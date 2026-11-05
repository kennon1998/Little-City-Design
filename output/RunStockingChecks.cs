using UnityEngine;
using UnityEditor;
using UnityEditor.SceneManagement;
public static class RunStockingChecks
{
    public static string Rules()
    {
        string result = TicketSystemChecks.RunRules();
        if (EditorSceneManager.GetActiveScene().path != "Assets/GasStation/Scenes/GasStation_Walk.unity")
        {
            if (EditorSceneManager.GetActiveScene().isDirty) throw new System.Exception("Unsaved scene; not replacing it.");
            EditorSceneManager.OpenScene("Assets/GasStation/Scenes/GasStation_Walk.unity");
        }
        StationWorkChecks.CheckMovement();
        return result;
    }
    public static string Play() => StationWorkChecks.RunPlay() + "\n" + TicketSystemChecks.RunPlayChecks();
}
