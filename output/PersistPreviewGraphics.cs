using System.Linq;
using UnityEditor;
using UnityEngine;
using UnityEngine.Rendering;
public static class PersistPreviewGraphics
{
    public static string Main()
    {
        if (EditorApplication.isPlaying) throw new System.Exception("Exit Play mode before saving graphics settings.");
        if (SystemInfo.graphicsDeviceType != GraphicsDeviceType.Direct3D11) throw new System.Exception("Verify Direct3D 11 first.");
        var target = BuildTarget.StandaloneWindows64;
        var previous = PlayerSettings.GetGraphicsAPIs(target);
        var preferred = new[] { GraphicsDeviceType.Direct3D11 }.Concat(previous.Where(api => api != GraphicsDeviceType.Direct3D11)).ToArray();
        PlayerSettings.SetUseDefaultGraphicsAPIs(target, false);
        PlayerSettings.SetGraphicsAPIs(target, preferred);
        AssetDatabase.SaveAssets();
        return "Windows graphics preference saved: " + string.Join(", ", PlayerSettings.GetGraphicsAPIs(target));
    }
}
