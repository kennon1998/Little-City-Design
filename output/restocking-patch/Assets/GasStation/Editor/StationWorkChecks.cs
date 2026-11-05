using System;
using System.Linq;
using UnityEditor;
using UnityEditor.Animations;
using UnityEngine;

/// <summary>Exercises work input, reachability and payments with a disposable wallet in the real scene.</summary>
public static class StationWorkChecks
{
    static void Check(bool condition, string message) { if (!condition) throw new Exception("Station work check failed: " + message); }

    [MenuItem("Little City/Work/Check Movement and Animation")]
    public static void CheckMovement()
    {
        var walker = UnityEngine.Object.FindAnyObjectByType<FirstPersonWalker>();
        Check(walker != null, "open GasStation_Walk first");
        Check(Mathf.Abs(walker.walkSpeed - 2.865f) < .001f && Mathf.Abs(walker.runSpeed - 5.763225f) < .001f, "scene movement is 50 percent faster");
        var controller = AssetDatabase.LoadAssetAtPath<AnimatorController>("Assets/GasStation/Animation/Player.controller");
        var tree = (BlendTree)controller.layers[0].stateMachine.defaultState.motion;
        Check(Mathf.Abs(tree.children[1].threshold - walker.walkSpeed) < .001f && Mathf.Abs(tree.children[1].timeScale - 1.5f) < .001f, "walk stride matches movement");
        Check(Mathf.Abs(tree.children[2].threshold - walker.runSpeed) < .001f && Mathf.Abs(tree.children[2].timeScale - 1.725f) < .001f, "run stride matches movement");
        Check(Mathf.Abs(tree.children[0].timeScale - 1) < .001f, "idle keeps its natural speed");
        Debug.Log("PASS: 50% faster scene movement with matching walk/run animations.");
    }

    [MenuItem("Little City/Work/Check Clock-in Play Loop")]
    public static void RunPlayMenu() => Debug.Log(RunPlay());

    public static string RunPlay()
    {
        Check(Application.isPlaying, "enter Play mode first");
        var hud = UnityEngine.Object.FindAnyObjectByType<GameHud>();
        Check(hud != null && hud.Work != null, "work UI and props initialized");
        var store = new TicketSystemChecks.MemoryStore { json = JsonUtility.ToJson(new TicketSave { money = 0 }) };
        var wallet = new TicketWallet(TicketCatalog.Load(), store);
        var previous = hud.UseWalletForChecks(wallet);
        var walker = hud.walker;
        var cc = walker.GetComponent<CharacterController>();
        var start = walker.transform.position;
        var work = hud.Work;
        void At(Vector3 point) { cc.enabled = false; walker.transform.position = point; cc.enabled = true; Physics.SyncTransforms(); }
        try
        {
            hud.OpenShop(false);
            At(new Vector3(13, .2f, -24));
            hud.StartJob();
            Check(!hud.JobActive, "cannot clock in from the street");
            At(StationWork.ClockPoint);
            hud.StartJob();
            Check(hud.JobActive && wallet.State.money == 0, "clock in costs nothing");
            At(GameHud.BoxPoint);
            Check(work.CanReachTarget, "stockroom pickup point is reachable");
            Check(!work.HoldWork(true, .5f) && !work.Carrying, "short hold cannot pick up");
            work.HoldWork(false, 0);
            Check(!work.HoldWork(true, .9f), "released hold resets progress");
            Check(work.HoldWork(true, .4f) && work.Carrying && wallet.State.money == 0, "full hold picks up without paying");
            Check(!work.HoldWork(true, 5f) && wallet.State.money == 0, "holding key cannot repeat actions");
            Check(!hud.TryJobStep(), "cannot stock a shelf from the stockroom");
            hud.StartScratching();
            Check(!hud.ScratchOpen, "box must be put down before scratching");
            At(hud.JobTarget);
            Check(work.CanReachTarget, "stocking point is reachable");
            Check(!work.HoldWork(true, 2f), "new target still requires release");
            work.HoldWork(false, 0);
            Check(!work.HoldWork(true, .5f), "begin stocking");
            At(new Vector3(13, .2f, -24));
            Check(!work.HoldWork(true, 2f), "leaving target cancels stocking");
            At(hud.JobTarget);
            Check(!work.HoldWork(true, .8f), "returning starts a fresh hold");
            hud.OpenShop(true);
            work.Tick(null, true);
            hud.OpenShop(false);
            Check(!work.HoldWork(true, .8f), "opening a menu resets work progress");
            Check(work.HoldWork(true, .5f) && !work.Carrying && wallet.State.money == 100, "shelf delivery earns $1");
            Check(!work.HoldWork(true, 3f) && wallet.State.money == 100, "delivery cannot pay twice");
            At(new Vector3(7.3f, .2f, 10.5f));
            Check(!work.CanReachTarget, "cannot pick up through the stockroom wall");
            hud.ClockOut();
            Check(hud.JobActive, "clock-out requires the counter");
            At(StationWork.ClockPoint);
            hud.ClockOut();
            Check(!hud.JobActive && wallet.State.money == 100 && wallet.State.jobShiftEarnings == 100, "clock out keeps earned wages");
            Check(!work.HoldWork(true, 5f), "off-clock work cannot pay");
            hud.StartJob();
            Check(hud.JobActive && wallet.State.jobShiftEarnings == 0 && wallet.State.money == 100, "clock in for another shift");
            Check(work.StockingPositions.Count == 66, "all 22 product rows have left/center/right approaches");
            int exercised = 0;
            foreach (var position in work.StockingPositions)
            {
                // Isolated saved jobs let every product and approach be exercised without changing player progress.
                var sampleStore = new TicketSystemChecks.MemoryStore { json = JsonUtility.ToJson(new TicketSave {
                    money = 0, jobTripsLeft = TicketWallet.JobTrips, jobWageVersion = 1, jobCarrying = true,
                    jobBoxId = "approach-" + exercised, jobProduct = position.Bay.Product }) };
                var sample = new TicketWallet(TicketCatalog.Load(), sampleStore);
                foreach (var shared in work.StockingPositions.Where(p => p.Id != position.Id
                    && p.Bay.Product == position.Bay.Product && p.Point == position.Point))
                    sample.State.stockedSections.Add(new StockedSection { id = shared.Id, boxes = 1 });
                hud.UseWalletForChecks(sample);
                At(position.Point);
                Check(work.CanReachTarget, "reachable " + position.Id);
                Check(Vector3.Distance(hud.JobTarget, position.Point) < .01f, "nearest matching position " + position.Id);
                string creditedSection = work.TargetSectionId, identity = sample.State.jobBoxId;
                Check(creditedSection == position.Id, "each product row can be selected at its approach");
                Check(StockingLayout.ProductFor(creditedSection) == position.Bay.Product, "product matches target bay");
                Check(work.HoldWork(true, StationWork.HoldSeconds), "stock from " + position.Id);
                Check(sample.State.money == 100 && sample.State.jobShiftEarnings == 100 && sample.State.jobBoxesStocked == 1,
                    "exactly $1 at " + position.Id);
                Check(sample.State.stockedSections.Single(s => s.id == creditedSection).boxes == 1,
                    "correct section credited " + position.Id);
                Check(!work.HoldWork(true, 5) && !hud.TryJobStep() && !sample.StockBox(identity, creditedSection, true, out _)
                    && sample.State.money == 100, "no duplicate credit " + position.Id);
                exercised++;
            }
            var wall = work.StockingPositions.First(p => p.Bay.Fixture == "Wall_Back_Shelf");
            Check(work.StockingPositions.Where(p => p.Bay.Fixture == "Wall_Back_Shelf").All(p => p.Bay.Face == 1), "wall has only its accessible face");
            var blocked = new TicketWallet(TicketCatalog.Load(), new TicketSystemChecks.MemoryStore { json = JsonUtility.ToJson(new TicketSave {
                jobTripsLeft = 2, jobWageVersion = 1, jobCarrying = true, jobBoxId = "wall-test", jobProduct = wall.Bay.Product }) });
            hud.UseWalletForChecks(blocked);
            At(wall.Surface - wall.Normal * .65f);
            Check(!work.CanReachTarget && !work.HoldWork(true, 2) && blocked.State.money == 0, "cannot stock through back of wall shelf");
            At(work.StockingPositions.First(p => p.Bay.Product == "auto").Point);
            Check(!work.CanReachTarget && !hud.TryJobStep(), "wrong product fixture rejected in scene");
            var chipPositions = work.StockingPositions.Where(p => p.Bay.Product == "chips" && p.Bay.Face == -1).ToArray();
            var interrupted = new TicketWallet(TicketCatalog.Load(), new TicketSystemChecks.MemoryStore { json = JsonUtility.ToJson(new TicketSave {
                jobTripsLeft = 2, jobWageVersion = 1, jobCarrying = true, jobBoxId = "section-change", jobProduct = "chips" }) });
            hud.UseWalletForChecks(interrupted);
            At(chipPositions[0].Point);
            Check(!work.HoldWork(true, .8f), "begin left section");
            At(chipPositions[1].Point);
            Check(!work.HoldWork(true, .8f) && interrupted.State.money == 0, "changing sections restarts hold");
            Check(work.HoldWork(true, .5f) && interrupted.State.money == 100, "new section completes once");
            Debug.Log("PASS: " + exercised + " product-row approaches across three aisle shelves (both faces) and one wall shelf; exact $1 payments, correct sections, wrong-product and rear-wall rejection, duplicate prevention and section-change holds.");
            return "PASS: clock-in/out, reachable job points, interrupted holds, release gating, menus, per-box pay, repeat shifts and range checks in Play mode.";
        }
        finally
        {
            work.ResetHold();
            hud.OpenShop(false);
            hud.UseWalletForChecks(previous);
            At(start);
        }
    }
}
