using UnityEditor;
using UnityEngine.SceneManagement;
public static class ClosePreviewEditor
{
    public static string Main()
    {
        if (EditorApplication.isPlaying) throw new System.Exception("Exit Play mode first.");
        for (int i = 0; i < SceneManager.sceneCount; i++)
            if (SceneManager.GetSceneAt(i).isDirty) throw new System.Exception("Unsaved scene; preserving editor session.");
        EditorApplication.delayCall += () => EditorApplication.Exit(0);
        return "Closing clean editor session for graphics-mode restart.";
    }
}
