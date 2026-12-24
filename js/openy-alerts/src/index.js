console.log('OpenY Alerts initialising...');

import React from 'react';
import ReactDOM from 'react-dom';
import cookie from 'react-cookies';
import AppHeader from './AppHeader';
import AppFooter from './AppFooter';

import { Provider } from 'react-redux';
import store from './stores/store';

/**
 * Creates the mount element and renders the app into it.
 *
 * The element goes into the placeholder when there is one, else right after
 * the anchor element.
 */
function mountAlerts(id, placeholder, anchor, App) {
  const mount = document.createElement('div');
  mount.id = id;
  if (placeholder) {
    placeholder.appendChild(mount);
  } else {
    anchor.parentNode.insertBefore(mount, anchor.nextSibling);
  }
  ReactDOM.render(
    <Provider store={store}>
      <App />
    </Provider>,
    mount
  );
}

if (typeof Drupal === 'undefined') {
  ReactDOM.render(
    <Provider store={store}>
      <AppHeader />
    </Provider>,
    document.getElementById('openy_alerts_app_header')
  );
}

if (typeof Drupal === 'undefined') {
  ReactDOM.render(
    <Provider store={store}>
      <AppFooter />
    </Provider>,
    document.getElementById('openy_alerts_app_footer')
  );
} else {
  Drupal.behaviors.openy_alerts_app = {
    attach: context => {
      const header_placeholder = document.querySelector('#openy_alerts_header_placeholder');
      const footer_placeholder = document.querySelector('#openy_alerts_footer_placeholder');
      // Do not start on admin urls.
      if (
        location.pathname.substring(1).startsWith('admin') ||
        drupalSettings.path.currentPathIsAdmin === true
      ) {
        return;
      }
      // The value "all" is set by automated screenshot tests to hide every alert.
      if (cookie.load('alerts_dismiss') === 'all') {
        return;
      }
      // Insert header region for alerts after <header> element.
      if (document.getElementById('openy_alerts_app_header') !== null) {
        console.log('OpenY Alerts openy_alerts_app_header found...');
        return;
      }
      if (document.getElementById('openy_alerts_app_footer') !== null) {
        console.log('OpenY Alerts openy_alerts_app_footer found...');
        return;
      }

      const header = document.getElementsByTagName('header')[0];
      // A page without <header> (the login page) gets no header alerts.
      if (header_placeholder || header) {
        mountAlerts(
          'openy_alerts_app_header',
          header_placeholder,
          header,
          AppHeader
        );
        console.log('OpenY Alerts header initialised...');
      }

      // Insert footer region for alerts inside "pre-footer" class element.
      const preFooter = document.getElementsByClassName('pre-footer')[0];
      // Lily theme has "pre-footer"; otherwise append after the main anchor.
      const anchor = preFooter || document.getElementById('main');
      if (footer_placeholder || anchor) {
        mountAlerts('openy_alerts_app_footer', footer_placeholder, anchor, AppFooter);
        console.log('OpenY Alerts footer initialised...');
      }
    }
  };
}
