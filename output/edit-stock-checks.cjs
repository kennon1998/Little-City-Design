const fs=require('fs');const root='output/restocking-patch/Assets/GasStation/Editor/';
let p=root+'TicketSystemChecks.cs',s=fs.readFileSync(p,'utf8');
s=s.replace(/(w|legacy)\.WorkStep\(/g,'WorkStep($1, ');
s=s.replace('    static void Finish(',`    static bool WorkStep(TicketWallet wallet, bool atTarget, out bool finished, out string error)
    {
        bool carrying = wallet.State.jobCarrying, last = wallet.State.jobTripsLeft == 1;
        string section = StockingLayout.Bays.First(b => b.Product == (wallet.State.jobProduct ?? StockingLayout.Products[0])).SectionId(0);
        bool ok = carrying ? wallet.StockBox(wallet.State.jobBoxId, section, atTarget, out error)
            : wallet.PickUpBox(atTarget, out error);
        finished = ok && carrying && last;
        return ok;
    }
    static void Finish(`);
s=s.replace('        store = Seed(); w = Load(store); store.fail = true;',`        store = Seed(0); w = Load(store);
        Check(w.StartJob(out _) && w.PickUpBox(true, out _), "product box issued");
        string boxId = w.State.jobBoxId, product = w.State.jobProduct;
        string target = StockingLayout.Bays.First(b => b.Product == product).SectionId(1);
        string wrong = StockingLayout.Bays.First(b => b.Product != product).SectionId(1);
        w = Load(store);
        Check(w.State.jobBoxId == boxId && w.State.jobProduct == product, "box identity and product survive reload");
        Check(!w.PickUpBox(true, out _) && !w.StockBox(boxId, wrong, true, out _)
            && !w.StockBox("stale", target, true, out _) && !w.StockBox(boxId, target, false, out _)
            && !w.StockBox(boxId, "missing", true, out _) && w.State.money == 0, "wrong product, identity, position and section rejected");
        store.fail = true;
        Check(!w.StockBox(boxId, target, true, out _) && w.State.stockedSections.Count == 0 && w.State.money == 0, "failed save cannot credit a section");
        store.fail = false;
        Check(w.StockBox(boxId, target, true, out _) && w.State.money == 100, "one product box pays exactly $1");
        w = Load(store);
        Check(w.State.stockedSections.Single().id == target && w.State.stockedSections.Single().boxes == 1
            && !w.StockBox(boxId, target, true, out _) && w.State.money == 100, "section saved and reload replay rejected");
        Check(w.PickUpBox(true, out _) && !w.StockBox(boxId, target, true, out _) && w.State.money == 100, "old box cannot consume a new box");
        foreach (var definition in cat.tickets)
        {
            var fresh = Load(Seed(definition.Price));
            Check(fresh.Purchase(definition.id, definition.id, true, out _, out _) && fresh.State.money == 0, "all tickets available at exact original price");
        }

        store = Seed(); w = Load(store); store.fail = true;`);
fs.writeFileSync(p,s);
p=root+'StationWorkChecks.cs';s=fs.readFileSync(p,'utf8').replace('using System;','using System;\nusing System.Linq;').replaceAll('At(GameHud.ShelfPoint);','At(hud.JobTarget);');
s=s.replace('            return "PASS: clock-in/out',`            Check(work.StockingPositions.Count == 66, "all 22 product rows have left/center/right approaches");
            int exercised = 0;
            foreach (var position in work.StockingPositions)
            {
                // Isolated saved jobs let every product and approach be exercised without changing player progress.
                var sampleStore = new TicketSystemChecks.MemoryStore { json = JsonUtility.ToJson(new TicketSave {
                    money = 0, jobTripsLeft = TicketWallet.JobTrips, jobWageVersion = 1, jobCarrying = true,
                    jobBoxId = "approach-" + exercised, jobProduct = position.Bay.Product }) };
                var sample = new TicketWallet(TicketCatalog.Load(), sampleStore);
                hud.UseWalletForChecks(sample);
                At(position.Point);
                Check(work.CanReachTarget, "reachable " + position.Id);
                Check(Vector3.Distance(hud.JobTarget, position.Point) < .01f, "nearest matching position " + position.Id);
                string creditedSection = work.TargetSectionId, identity = sample.State.jobBoxId;
                Check(StockingLayout.ProductFor(creditedSection) == position.Bay.Product, "product matches target bay");
                Check(work.HoldWork(true, StationWork.HoldSeconds), "stock from " + position.Id);
                Check(sample.State.money == 100 && sample.State.jobShiftEarnings == 100 && sample.State.jobBoxesStocked == 1,
                    "exactly $1 at " + position.Id);
                Check(sample.State.stockedSections.Single().id == creditedSection && sample.State.stockedSections.Single().boxes == 1,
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
            return "PASS: clock-in/out`);
fs.writeFileSync(p,s);
