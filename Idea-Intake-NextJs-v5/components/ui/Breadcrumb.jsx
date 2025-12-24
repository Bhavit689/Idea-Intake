'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '../AppIcon';

const Breadcrumb = ({ customItems = null }) => {
  const pathname = usePathname();

  const routeMap = {
    '/dashboard': { label: 'Dashboard', icon: 'LayoutDashboard' },
    '/submit-idea': { label: 'Submit Idea', icon: 'Plus' },
    '/browse-ideas': { label: 'Browse Ideas', icon: 'Search' },
    '/idea-details': { label: 'Idea Details', icon: 'FileText' },
  };

  const generateBreadcrumbs = () => {
    if (customItems) return customItems;

    const breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' }
    ];

    if (pathname !== '/dashboard') {
      const currentRoute = routeMap[pathname];
      if (currentRoute) {
        breadcrumbs.push({
          label: currentRoute.label,
          path: pathname,
          icon: currentRoute.icon,
          current: true
        });
      }
    } else {
      breadcrumbs[0].current = true;
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs.length <= 1 && pathname === '/dashboard') {
    return null;
  }

  return (
    <nav
      className="flex items-center space-x-2 text-sm text-muted-foreground mb-6"
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-2">
        {breadcrumbs.map((item, index) => (
          <li key={item.path || index} className="flex items-center">
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="mx-2 text-muted-foreground/60" />
            )}
            {item.current ? (
              <span className="flex items-center space-x-1 text-foreground font-medium">
                <Icon name={item.icon} size={14} />
                <span>{item.label}</span>
              </span>
            ) : (
              <Link
                href={item.path}
                className="flex items-center space-x-1 hover:text-foreground transition-smooth"
              >
                <Icon name={item.icon} size={14} />
                <span>{item.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
