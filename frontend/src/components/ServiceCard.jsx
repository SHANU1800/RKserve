import React from 'react';
import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <Link to={`/service/${service._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
        {service.images?.length > 0 && (
          <img
            src={service.images[0]}
            alt={service.title}
            className="w-full h-48 object-cover"
          />
        )}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 truncate">
            {service.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{service.category}</p>
          <p className="text-gray-700 text-sm mt-2 line-clamp-2">
            {service.description}
          </p>
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center">
              {service.provider?.avatar && (
                <img
                  src={service.provider.avatar}
                  alt={service.provider.name}
                  className="w-8 h-8 rounded-full mr-2"
                />
              )}
              <div className="text-sm">
                <p className="font-medium text-gray-900">
                  {service.provider?.name}
                </p>
                <div className="flex items-center text-yellow-400">
                  <span>★</span>
                  <span className="text-gray-600 ml-1">
                    {service.rating?.toFixed(1)} ({service.reviewCount})
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <span className="text-2xl font-bold text-green-600">
              ${service.price}
            </span>
            <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 text-sm">
              View
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
