(function () {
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
   * Equal heights per row, as matchHeight did; run again on every resize.
   */
  function equalizeAlerts(alerts) {
    groupRows(alerts).forEach(equalizeRow);
  }

  /**
   * Match Height on alerts.
   */
  Drupal.behaviors.alertsHeight = {
    attach: function (context, settings) {
      if (settings.path.currentPathIsAdmin !== true) {
        setTimeout(function () {
          const alerts = Array.from(context.querySelectorAll('[class^="alert"]'));
          equalizeAlerts(alerts);
          window.addEventListener('resize', function () {
            equalizeAlerts(alerts);
          });
        }, 1000);
      }
    }
  };

})();
