import React from 'react';
import { Resource, Audience, Category } from '../types';

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const getAudienceStyles = (audience: Audience, category: Category) => {
    // If it's specifically a kids resource, we check if it also serves spouses
    if (category === Category.MILITARY_KIDS) {
      const isForSpouse = audience === Audience.SPOUSE || audience === Audience.BOTH || audience === Audience.ALL_FAMILY;
      return {
        bg: 'bg-orange-50 text-orange-700 border-orange-100',
        icon: isForSpouse ? 'fa-user-group text-orange-600' : 'fa-child-reaching text-orange-600',
        label: isForSpouse ? 'Kids & Spouses' : 'Military Kids'
      };
    }

    switch (audience) {
      case Audience.VETERAN:
        return {
          bg: 'bg-blue-50 text-blue-700 border-blue-100',
          icon: 'fa-medal text-blue-600',
          label: 'Veterans'
        };
      case Audience.SPOUSE:
        return {
          bg: 'bg-teal-50 text-teal-700 border-teal-100',
          icon: 'fa-heart-pulse text-teal-600',
          label: 'Spouses'
        };
      case Audience.ALL_FAMILY:
        return {
          bg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
          icon: 'fa-house-chimney-user text-indigo-600',
          label: 'Veterans, Spouses & Kids'
        };
      default:
        return {
          bg: 'bg-purple-50 text-purple-700 border-purple-100',
          icon: 'fa-users text-purple-600',
          label: 'Veterans & Spouses'
        };
    }
  };

  const styles = getAudienceStyles(resource.audience, resource.category);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col gap-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold border ${styles.bg}`}>
              <i className={`fas ${styles.icon} mr-1.5`}></i>
              {styles.label.toUpperCase()}
            </span>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              {resource.category}
            </span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          {resource.name}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-3 mb-6 leading-relaxed flex-1">
          {resource.description}
        </p>
        
        <a 
          href={resource.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors mt-auto"
        >
          Access Program
          <i className="fas fa-arrow-right ml-2 text-xs opacity-70"></i>
        </a>
      </div>
    </div>
  );
};

export default ResourceCard;