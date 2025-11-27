import React from 'react';

const activities = [
  { name: 'Dany', time: 'Today at 12:32', action: 'Opened Long 10X', color: '#50E58E' },
  { name: 'Gabriel', time: 'Today at 12:45', action: 'Opened Short 100X', color: '#F6B14E' },
];

const RecentActivity = () => {
  return (
    <div className="px-5 py-3 space-y-2">
      {activities.map((activity, index) => (
        <div key={index} className="text-sm">
          <p className="font-semibold" style={{ color: activity.color }}>
            {activity.name}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-gray-500 text-xs">
            <span>{activity.time}</span>
            <span className="text-gray-400">{activity.action}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;

