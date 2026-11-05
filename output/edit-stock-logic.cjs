const fs=require('fs'); const root='output/restocking-patch/';
function edit(p,fn){let s=fs.readFileSync(root+p,'utf8');fs.writeFileSync(root+p,fn(s));}
const game='Assets/GasStation/Scripts/Game/';
edit(game+'GameHud.cs',s=>s.replaceAll('collectorButton','noRebateButton').replaceAll('StationPerk.Collector','StationPerk.None').replaceAll('COLLECTOR / DOUBLE REP','NO CASH REBATE').replace(', ShelfPoint = new Vector3(4.6f, .2f, 2.4f)','').replace('Wallet != null && Wallet.State.jobCarrying ? ShelfPoint : BoxPoint','Wallet != null && Wallet.State.jobCarrying && Work != null ? Work.TargetPoint : BoxPoint').replace('        if (!Wallet.WorkStep(Work != null && Work.CanReachTarget, out _, out string error))','        string error = null;\n        bool valid = Work != null && Work.CanReachTarget;\n        bool success = valid && (Wallet.State.jobCarrying\n            ? Wallet.StockBox(Wallet.State.jobBoxId, Work.TargetSectionId, true, out error)\n            : Wallet.PickUpBox(true, out error));\n        if (!success)').replace('"Box picked up. Take it to the marked shelf."','$"{StockingLayout.Label(Wallet.State.jobProduct)} box picked up. Take it to a matching shelf bay."'));
edit(game+'TicketWallet.cs',s=>s.replace('    public bool jobCarrying;','    public bool jobCarrying;\n    public string jobBoxId, jobProduct;\n    public List<StockedSection> stockedSections = new List<StockedSection>();').replace('        // Old Collector selections',`        // Older carried boxes had no product or identity. Assign once, then persist with the next action.
        if (State.stockedSections == null) State.stockedSections = new List<StockedSection>();
        if (State.stockedSections.Any(s => s == null || StockingLayout.ProductFor(s.id) == null || s.boxes < 0)
            || State.stockedSections.Select(s => s.id).Distinct().Count() != State.stockedSections.Count)
            throw new InvalidDataException("Invalid stocked sections.");
        if (State.jobCarrying && string.IsNullOrEmpty(State.jobBoxId))
        { State.jobBoxId = Guid.NewGuid().ToString("N"); State.jobProduct = NextProduct; }
        if (State.jobCarrying && !StockingLayout.Products.Contains(State.jobProduct))
            throw new InvalidDataException("Invalid stock box product.");
        // Old Collector selections`).replaceAll('            State.jobCarrying = false;','            State.jobCarrying = false;\n            State.jobBoxId = State.jobProduct = null;').replace(/    public bool WorkStep\(.*?\n    }\n}/s,`    string NextProduct => StockingLayout.Products[State.jobBoxesStocked % StockingLayout.Products.Length];

    public bool PickUpBox(bool atStockroom, out string error)
    {
        error = null;
        if (!atStockroom || !ClockedIn || State.jobCarrying) return false;
        return Commit(() =>
        {
            State.jobCarrying = true;
            State.jobBoxId = Guid.NewGuid().ToString("N");
            State.jobProduct = NextProduct;
        }, out error);
    }

    public bool StockBox(string boxId, string sectionId, bool atTarget, out string error)
    {
        error = null;
        if (!atTarget || !ClockedIn || !State.jobCarrying || string.IsNullOrEmpty(boxId)
            || boxId != State.jobBoxId || StockingLayout.ProductFor(sectionId) != State.jobProduct) return false;
        return Commit(() =>
        {
            PayLegacyWork();
            PayBoxes(1);
            var section = State.stockedSections.Find(s => s.id == sectionId);
            if (section == null) { section = new StockedSection { id = sectionId }; State.stockedSections.Add(section); }
            section.boxes = checked(section.boxes + 1);
            State.jobCarrying = false;
            State.jobBoxId = State.jobProduct = null;
            if (--State.jobTripsLeft == 0) State.jobTripsLeft = JobTrips;
        }, out error);
    }
}`));
edit(game+'StationWork.cs',s=>s.replace('public bool CanReachTarget => hud != null && hud.JobActive && CanReach(hud.JobTarget);',`public bool CanReachTarget => hud != null && hud.JobActive && (Carrying
        ? Target != null && Target.OnFace(hud.walker.transform.position) && CanReach(Target.Point)
        : CanReach(GameHud.BoxPoint));
    public IReadOnlyList<StockingLayout.Position> StockingPositions => stockingPositions;
    public StockingLayout.Position Target => NearestTarget();
    public Vector3 TargetPoint => Target?.Point ?? GameHud.BoxPoint;
    public string TargetSectionId => Target?.Id;
    readonly List<StockingLayout.Position> stockingPositions = new List<StockingLayout.Position>();
    string holdTarget;

    StockingLayout.Position NearestTarget()
    {
        if (!Carrying || hud.walker == null) return null;
        StockingLayout.Position nearest = null, reachable = null;
        float best = float.PositiveInfinity, bestReachable = float.PositiveInfinity;
        Vector3 player = hud.walker.transform.position;
        foreach (var position in stockingPositions)
        {
            if (position.Bay.Product != hud.Wallet.State.jobProduct) continue;
            float distance = (player - position.Point).sqrMagnitude;
            if (distance < best) { best = distance; nearest = position; }
            if (distance < bestReachable && position.OnFace(player) && CanReach(position.Point))
            { bestReachable = distance; reachable = position; }
        }
        return reachable ?? nearest;
    }`).replace('        hud = owner;','        hud = owner;\n        stockingPositions.AddRange(StockingLayout.FindPositions());').replace('public void ResetHold() { holdTime = 0; needsRelease = false; }','public void ResetHold() { holdTime = 0; needsRelease = false; holdTarget = null; }').replace('{ holdTime = 0; return false; }','{ holdTime = 0; holdTarget = null; return false; }').replace('        holdTime += Mathf.Max(0, deltaTime);',`        string target = Carrying ? hud.Wallet.State.jobBoxId + "/" + TargetSectionId : "pickup";
        if (holdTarget != target) { holdTime = 0; holdTarget = target; }
        holdTime += Mathf.Max(0, deltaTime);`).replace('"Carry the box to the marked shelf.\\nHold E to stock it."','$"Carry {StockingLayout.Label(state.jobProduct)} to a matching bay.\\nHold E to stock it."').replace('(Carrying ? "STOCK THE SHELF" : "STOCKROOM / PICK UP")','(Carrying ? $"STOCK {StockingLayout.Label(state.jobProduct).ToUpperInvariant()} / ROW {Target?.Bay.Level + 1}" : "STOCKROOM / PICK UP")'));
edit('SCRATCH_TICKETS.md',s=>s.replace('Collector rep vs album progress','album progress').replace('Each stocked box immediately','Use the nearest matching product bay: left, center or right sections on either aisle face, or the exposed wall-shelf face. The box product and credited section persist across reloads. Each stocked box immediately'));
edit('README.md',s=>s.replace('`Scripts/Game/StationWork.cs` | Work targets, hold input, carried box and task markers','`Scripts/Game/StationWork.cs`, `StockingLayout.cs` | Product bays, nearest accessible stocking positions, hold input, carried box and task markers'));
fs.writeFileSync(root+game+'StockingLayout.cs.meta','fileFormatVersion: 2\nguid: 74aa28abe2534dd2b63cb4e62c695d8e\n');
