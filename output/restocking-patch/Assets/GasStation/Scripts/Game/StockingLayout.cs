using System;
using System.Collections.Generic;
using UnityEngine;

/// <summary>Product rows match build_products.py's fixture plan. Each row has three stocking sections.</summary>
public static class StockingLayout
{
    public sealed class Bay
    {
        public readonly string Id, Fixture, Product;
        public readonly int Face, Level;
        public Bay(string fixture, int face, int level, string product)
        { Fixture = fixture; Face = face; Level = level; Product = product; Id = fixture + "/" + face + "/" + level; }
        public string SectionId(int section) => Id + "/" + section;
    }

    public sealed class Position
    {
        public Bay Bay;
        public int Section;
        public Vector3 Point, Surface, Normal;
        public float HalfWidth;
        public string Id => Bay.SectionId(Section);
        public bool OnFace(Vector3 player) => Vector3.Dot(player - Surface, Normal) > .1f
            && Mathf.Abs(player.z - Point.z) <= HalfWidth && Mathf.Abs(player.y - Point.y) < .6f;
    }

    public static readonly string[] Products = { "chips", "snacks", "nuts", "cookies", "cereal", "pasta", "pantry_top", "canned", "paper", "laundry", "clean", "auto" };
    public static readonly IReadOnlyList<Bay> Bays = Build();
    static List<Bay> Build()
    {
        var bays = new List<Bay>();
        void Face(string fixture, int side, params string[] products)
        { for (int row = 0; row < products.Length; row++) bays.Add(new Bay(fixture, side, row, products[row])); }
        Face("Shelf_Gondola_1", -1, "chips", "snacks", "nuts");
        Face("Shelf_Gondola_1", 1, "chips", "cookies", "nuts");
        Face("Shelf_Gondola_2", -1, "cereal", "pasta", "pantry_top");
        Face("Shelf_Gondola_2", 1, "canned", "canned", "pantry_top");
        Face("Shelf_Gondola_3", -1, "paper", "laundry", "clean");
        Face("Shelf_Gondola_3", 1, "auto", "auto", "clean");
        Face("Wall_Back_Shelf", 1, "cookies", "nuts", "snacks", "pantry_top");
        return bays;
    }

    public static string ProductFor(string sectionId)
    {
        foreach (var bay in Bays)
            for (int section = 0; section < 3; section++)
                if (bay.SectionId(section) == sectionId) return bay.Product;
        return null;
    }

    // Imported fixtures are aligned to world X/Z by GasStationSetup. Bounds follow the actual scene geometry.
    public static List<Position> FindPositions()
    {
        var fixtures = new Dictionary<string, Bounds>();
        foreach (var renderer in UnityEngine.Object.FindObjectsByType<MeshRenderer>())
            foreach (var bay in Bays)
                if (renderer.name == bay.Fixture || renderer.name == bay.Fixture + "_X")
                { fixtures[bay.Fixture] = renderer.bounds; break; }
        var positions = new List<Position>();
        foreach (var bay in Bays)
        {
            if (!fixtures.TryGetValue(bay.Fixture, out var bounds)) continue;
            float faceX = bay.Face < 0 ? bounds.min.x : bounds.max.x;
            float width = bounds.size.z / 3;
            for (int section = 0; section < 3; section++)
            {
                float z = bounds.min.z + width * (section + .5f);
                positions.Add(new Position { Bay = bay, Section = section,
                    Point = new Vector3(faceX + bay.Face * .65f, .2f, z),
                    Surface = new Vector3(faceX, .2f, z), Normal = Vector3.right * bay.Face,
                    HalfWidth = width / 2 });
            }
        }
        return positions;
    }

    public static string Label(string product) => (product ?? "stock").Replace('_', ' ');
}

[Serializable] public class StockedSection
{
    public string id;
    public int boxes;
}
