using UnityEngine;
using UnityEditor;
public static class RefreshPreview
{
    public static string Main()
    {
        var game = EditorWindow.GetWindow(typeof(EditorWindow).Assembly.GetType("UnityEditor.GameView"));
        game.Show(); game.Focus();
        foreach (var window in Resources.FindObjectsOfTypeAll<EditorWindow>()) window.Repaint();
        EditorApplication.QueuePlayerLoopUpdate();
        return "Focused Game view and requested all editor panes repaint.";
    }
}
