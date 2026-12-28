import { jsx as _jsx } from "react/jsx-runtime";
import {
  Award, Brain, CircleHelp, Clock3, Clock6, Clock9, Crown,
  Eye, EyeOff, Gem, Hourglass, ImageOff, MousePointer,
  MousePointerClick, Rabbit, Shuffle, Smile, Star, Tag,
  ThumbsDown, ThumbsUp, Timer, TriangleAlert, Turtle,
  Waves, Copy, Gamepad2, Users, Zap, Sparkles, Activity,
  GraduationCap, StarOff, CheckCircle, ArrowLeft, ArrowRight,
  TrendingUp
} from "lucide-react";
// The symbol shown in front of each tag; a tag without one here gets the plain tag symbol.
const tagIcons = {
    "fast paced": Rabbit,
    "slow paced": Turtle,
    "high cps": MousePointerClick,
    "low cps": MousePointer,
    memory: Brain,
    shorter: Timer,
    short: Clock3,
    "medium length": Clock6,
    long: Clock9,
    "xl+": Hourglass,
    "good gameplay": ThumbsUp,
    "bad gameplay": ThumbsDown,
    "hard to sightread": EyeOff,
    "easy to sightread": Eye,
    confusing: CircleHelp,
    "awkward gameplay": Shuffle,
    "easy level": Smile,
    "flash warning": TriangleAlert,
    "low quality": ImageOff,
    "high quality": Gem,
    "award winning": Award,
    featured: Star,
    "top level": Crown,
    "great visuals": Eye,
    "bad visuals": EyeOff,
    "wave carried": Waves,
    "remake of level": Copy,
    "custom gameplay": Gamepad2,
    "dual": Users,
    "flashing lights": Zap,
    "good effects": Sparkles,
    "consistent cps": Activity,
    "needs practice": GraduationCap,
    "not enjoyable": ThumbsDown,
    "enjoyable": ThumbsUp,
    "great first level": Star,
    "bad first level": StarOff,
    "consistent gameplay": CheckCircle,
    "inconsistent gameplay": Shuffle,
    "first half heavy": ArrowLeft,
    "second half heavy": ArrowRight,
    "inconsistent cps": TrendingUp,
};
export function TagIcon({ name }) {
    const Icon = tagIcons[name.toLowerCase()] ?? Tag;
    return _jsx(Icon, { "aria-hidden": "true" });
}
