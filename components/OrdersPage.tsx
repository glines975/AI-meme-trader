import React from 'react';

const ORDERS = [
  { id: '1', type: 'BUY', asset: 'SOL', amount: '14.5', price: '$62.10', status: 'Filled', date: 'Today, 10:23 AM' },
  { id: '2', type: 'SELL', asset: 'BONK', amount: '1.2M', price: '$0.000012', status: 'Filled', date: 'Yesterday, 4:45 PM' },
  { id: '3', type: 'BUY', asset: 'JUP', amount: '500', price: '$1.04', status: 'Pending', date: 'Yesterday, 2:30 PM' },
  { id: '4', type: 'SELL', asset: 'WIF', amount: '200', price: '$3.20', status: 'Cancelled', date: 'Nov 14, 9:00 AM' },
];

export const OrdersPage: React.FC = () => {
  return (
    <div className="flex flex-col flex-1 h-full animate-fade-in">
      <div className="px-6 pt-2 pb-6">
        <h1 className="text-[26px] font-black text-[#162361] tracking-tighter leading-none">
          Recent Orders
        </h1>
      </div>

      <div className="flex-1 px-4 overflow-y-auto no-scrollbar pb-10">
        <div className="flex flex-col space-y-3">
          {ORDERS.map((order) => (
            <div key={order.id} className="bg-white p-4 rounded-[20px] border border-slate-100 shadow-sm flex justify-between items-center">
              <div className="flex flex-col">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded ${order.type === 'BUY' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    {order.type}
                  </span>
                  <span className="text-[15px] font-black text-[#162361]">{order.asset}</span>
                </div>
                <span className="text-[10px] font-bold text-gray-400">{order.date}</span>
              </div>
              
              <div className="flex flex-col items-end">
                <span className="text-[13px] font-black text-[#162361]">{order.amount} {order.asset}</span>
                <div className="flex items-center space-x-1.5">
                   <span className="text-[10px] font-bold text-gray-500">@{order.price}</span>
                   <StatusBadge status={order.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  let colorClass = 'bg-gray-100 text-gray-500';
  if (status === 'Filled') colorClass = 'bg-blue-50 text-blue-500';
  if (status === 'Pending') colorClass = 'bg-amber-50 text-amber-500';
  
  return (
    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${colorClass}`}>
      {status}
    </span>
  );
};