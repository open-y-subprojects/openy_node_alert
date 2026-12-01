(function (once) {
  "use strict";

  /**
   * Groups the elements by their top offset: one group is one row.
   */
  function groupRows(elements) {
    const rows = new Map();
    elements.forEach(function (element) {
      if (!rows.has(element.offsetTop)) {
        rows.set(element.offsetTop, []);
      }
      rows.get(element.offsetTop).push(element);
    });
    return Array.from(rows.values());
  }

  /**
   * Gives every element of the row the height of the tallest one.
   */
  function equalizeRow(row) {
    row.forEach(function (element) {
      element.style.height = '';
    });
    const tallest = Math.max(...row.map(function (element) {
      return element.offsetHeight;
    }));
    row.forEach(function (element) {
      element.style.height = tallest + 'px';
    });
  }

  /**
   * Equal heights per row for the alerts found in the root.
   */
  function equalizeAlerts(root) {
    // The carousel classes (alerts-carousel, __track, __slide) start with
    // "alert" too, but the carousel must keep the height of its slides.
    const alerts = root.querySelectorAll('[class^="alert"]:not([class^="alerts-carousel"])');
    groupRows(Array.from(alerts)).forEach(equalizeRow);
  }

  /**
   * Match Height on alerts.
   */
  Drupal.behaviors.alertsHeight = {
    attach: function (context, settings) {
      if (settings.path.currentPathIsAdmin !== true) {
        setTimeout(function () {
          equalizeAlerts(context);
        }, 1000);
        // One listener for the page, however many times the behavior attaches.
        once('alerts-height-resize', 'body').forEach(function () {
          window.addEventListener('resize', function () {
            equalizeAlerts(document);
          });
        });
      }
    }
  };

})(once);
