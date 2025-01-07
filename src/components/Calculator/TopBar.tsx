import { Clock, Bell, Wifi, Battery } from "lucide-react";

const TopBar = () => {
  return (
    <div className="w-full flex justify-between items-center px-4 py-2 text-white/80">
      <div className="text-sm">13:28</div>
      <div className="flex items-center gap-2">
        <Bell size={16} />
        <Wifi size={16} />
        <Battery size={16} />
        <span className="text-sm">37%</span>
      </div>
    </div>
  );
};

export default TopBar;