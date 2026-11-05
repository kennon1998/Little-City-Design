using System.Linq;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEditor;
using UnityEngine.SceneManagement;
public static class InspectPreview
{
    public static string Main()
    {
        var scene = SceneManager.GetActiveScene();
        return "Playing=" + EditorApplication.isPlaying + " paused=" + EditorApplication.isPaused + " scene=" + scene.path + " dirty=" + scene.isDirty
            + " pipeline=" + GraphicsSettings.currentRenderPipeline + " quality=" + QualitySettings.GetQualityLevel()
            + "\n" + string.Join("\n", Object.FindObjectsByType<Camera>(FindObjectsInactive.Include).Select(c => c.name + " enabled=" + c.enabled + " active=" + c.gameObject.activeInHierarchy
            + " position=" + c.transform.position + " rotation=" + c.transform.eulerAngles + " mask=" + c.cullingMask + " target=" + c.targetTexture + " display=" + c.targetDisplay + " rect=" + c.rect))
            + "\n" + string.Join("\n", Resources.FindObjectsOfTypeAll<EditorWindow>().Select(w => w.GetType().Name + " " + w.titleContent.text + " " + w.position));
    }
}
