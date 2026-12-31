public enum PlayMechanic { Kunai = 0, Kick = 1 }

public enum StoreStage { Stage1 = 0, Stage2 = 1, Stage3 = 2 }

public enum CharacterSlot { Player = 0, Stage1 = 1, Stage2Top = 2, Stage2Bottom = 3, Boss = 4 }

/// <summary>Same numbers as CharacterSkin: the player can only be a human skin.</summary>
public enum PlayerSkin
{
    SpiderMan = 0, BatMan = 1, Dream = 2, Argentina = 3, Portugal = 4,
    Suit930 = 5, Suit566 = 6, Suit742 = 7, Suit799 = 8, Suit922 = 9,
    Suit801 = 15, Suit720 = 16, Suit737 = 17, Suit694 = 18, Suit778 = 19,
    Suit616 = 20, Suit767 = 21, Suit634 = 22, Suit714 = 23, Suit552 = 24,
    Suit564 = 25, Suit567 = 26, Suit798 = 27, Suit664 = 28, Suit796 = 29,
    Suit838 = 30, Suit635 = 31, Suit550 = 32, Suit837 = 33, Suit733 = 34,
    Suit771 = 35, Suit950 = 36, Suit715 = 37, Suit660 = 38, Suit792 = 39,
    Suit819 = 40, Suit751 = 41, Suit815 = 42, Suit679 = 43
}

/// <summary>Index into CharacterLibrary. All 39 skins of the game's skin panel and 5 monsters.</summary>
public enum CharacterSkin
{
    SpiderMan = 0, BatMan = 1, Dream = 2, Argentina = 3, Portugal = 4,
    Suit930 = 5, Suit566 = 6, Suit742 = 7, Suit799 = 8, Suit922 = 9,
    Zombie = 10, Skeleton = 11, Creeper = 12, Piglin = 13, Dragon = 14,
    Suit801 = 15, Suit720 = 16, Suit737 = 17, Suit694 = 18, Suit778 = 19,
    Suit616 = 20, Suit767 = 21, Suit634 = 22, Suit714 = 23, Suit552 = 24,
    Suit564 = 25, Suit567 = 26, Suit798 = 27, Suit664 = 28, Suit796 = 29,
    Suit838 = 30, Suit635 = 31, Suit550 = 32, Suit837 = 33, Suit733 = 34,
    Suit771 = 35, Suit950 = 36, Suit715 = 37, Suit660 = 38, Suit792 = 39,
    Suit819 = 40, Suit751 = 41, Suit815 = 42, Suit679 = 43
}

public enum CharacterPose { Idle = 0, Throw = 1, Air = 2, Kick = 3, Land = 4, Wall = 5, Ceil = 6, Win = 7 }
