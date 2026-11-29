import { ChevronRight } from "lucide-react";

export default function RecordCard({
  icon,
  title,
  subtitle,
  date,
  status,
  color,
}) {
  return (
    <div className="bg-white rounded-3xl border shadow-sm hover:shadow-lg transition p-6">
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-5">

          <div
            className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center text-3xl`}
          >
            {icon}
          </div>

          <div>
            <h3 className="font-bold text-xl">{title}</h3>

            <p className="text-slate-500 mt-1">
              {subtitle}
            </p>

            <p className="text-sm text-slate-400 mt-2">
              {date}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            {status}
          </span>

          <ChevronRight className="text-slate-400" />
        </div>

      </div>
    </div>
  );
}