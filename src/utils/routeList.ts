import { ChatIcon } from '../assets/svg';
import Chatbot from '../pages/Chatbot';
import Dashboard from '../pages/Dashboard';
import { ElementConfig } from '../types/types';

export type routeListType = {
  title?: string;
  MenuIcon: any;
  route: string;
  className?: string;
  activeRoutes?: Array<string>;
  feature: string;
};

export const routeList: routeListType[] = [
  {
    title: 'Chats',
    MenuIcon: ChatIcon,
    route: '',
    className: '',
    activeRoutes: [''],
    feature: 'enableChats',
  },
  // {
  //   title: 'Dashboard',
  //   MenuIcon: ReportIcon,
  //   route: 'dashboard',
  //   className: '',
  //   activeRoutes: ['dashboard'],
  //   feature: 'enableDashboard',
  // },
];

export const routeWithElementList: ElementConfig[] = [
  {
    element: Dashboard,
    route: 'dashboard',
    feature: 'enableDashboard',
  },
  {
    element: Chatbot,
    route: '/',
    feature: 'enableChats',
  },
];
