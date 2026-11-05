using System.Linq;
using UnityEngine;
public static class InspectStocking
{
    public static string Main()
    {
        var hud = Object.FindAnyObjectByType<GameHud>();
        return "Positions: " + hud.Work.StockingPositions.Count + "\n" + string.Join("\n", Object.FindObjectsByType<Transform>(FindObjectsSortMode.None)
            .Where(t => t.name.Contains("Shelf") || t.name.Contains("Gondola"))
            .Select(t => t.name + " pos=" + t.position + " renderer=" + (t.GetComponent<Renderer>() ? t.GetComponent<Renderer>().bounds.ToString() : "none") + " collider=" + (t.GetComponent<Collider>() ? t.GetComponent<Collider>().bounds.ToString() : "none")));
    }
}
