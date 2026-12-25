window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;

  var STORY = {
    INTERLUDES: {},
    NODES: {},
    ENDINGS: {},
    resolveEnding: null,
    buildEndingFates: null,

    registerNodes: function (map) {
      if (!map || typeof map !== 'object') return;
      Object.keys(map).forEach(function (id) {
        STORY.NODES[id] = map[id];
      });
    },

    registerInterlude: function (id, obj) {
      if (!id || !obj) return;
      STORY.INTERLUDES[id] = obj;
    },

    registerEndings: function (map) {
      if (!map || typeof map !== 'object') return;
      Object.keys(map).forEach(function (id) {
        STORY.ENDINGS[id] = map[id];
      });
    }
  };

  APP.STORY = STORY;
})();
