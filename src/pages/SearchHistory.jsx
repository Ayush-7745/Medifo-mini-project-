import React from 'react';
import { Link } from 'react-router-dom';
import { History, Search, Clock } from 'lucide-react';
import { searchHistory } from '../data/mockData';

export const SearchHistory = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <h1 className="text-3xl font-extrabold text-gray-900 font-sans tracking-tight flex items-center">
          <History className="h-8 w-8 text-purple-600 mr-3" /> Search History
        </h1>
      </div>

      {searchHistory.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm flex flex-col items-center">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
            <Search className="h-10 w-10 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">No recent searches</h2>
          <p className="text-gray-500 max-w-sm font-medium">
            Your search history is empty. Start searching for medicines to see them listed here.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-left overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th colSpan="3" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Recent Activity
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {searchHistory.map((item, index) => (
                <tr key={index} className="hover:bg-primary-50 transition-colors group">
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center">
                      <Search className="flex-shrink-0 h-5 w-5 text-gray-400 group-hover:text-primary-500 mr-4" />
                      <div className="text-lg font-bold text-gray-900 group-hover:text-primary-700">{item.term}</div>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center text-sm font-medium text-gray-500">
                      <Clock className="flex-shrink-0 h-4 w-4 mr-2" />
                      {new Date(item.date).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-right text-sm font-medium">
                    <Link 
                      to={`/medicine/search?q=${item.term}`}
                      className="text-primary-600 hover:text-primary-900 bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-lg transition-colors font-bold"
                    >
                      Search Again
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
