using System.Collections.Generic;
using UnityEngine;

public static class FrameArtLibrary
{
    const string Root = "FrameArt/";
    static readonly Dictionary<string, Sprite[]> cache = new Dictionary<string, Sprite[]>();

    public static Sprite[] Get(CharacterId id, string state)
    {
        string frame = FrameKey(id);
        string key = frame + "/" + state;
        if (cache.TryGetValue(key, out var cached)) return cached;

        var sprites = new Sprite[5];
        for (int i = 0; i < sprites.Length; i++)
        {
            var sprite = Resources.Load<Sprite>(Root + frame + "/" + state + "_" + i);
            if (sprite == null) return null;
            sprites[i] = sprite;
        }
        cache[key] = sprites;
        return sprites;
    }

    static string FrameKey(CharacterId id)
    {
        switch (id)
        {
            case CharacterId.MesaPrime: return "Mesa";
            case CharacterId.WispPrime: return "Wisp";
            default: return "Excalibur";
        }
    }
}
