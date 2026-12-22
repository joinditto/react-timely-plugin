function _interopDefault (ex) { return (ex && (typeof ex === 'object') && 'default' in ex) ? ex['default'] : ex; }

var React = require('react');
var React__default = _interopDefault(React);
var reactDom = require('react-dom');

function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}

var _path;
function _extends$1() {
  _extends$1 = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends$1.apply(this, arguments);
}
function SvgCloseIcon(props) {
  return /*#__PURE__*/React.createElement("svg", _extends$1({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 22 22"
  }, props), _path || (_path = /*#__PURE__*/React.createElement("path", {
    d: "M11.192 9.071l7.779-7.778a1.5 1.5 0 012.12 2.121l-7.777 7.778 7.778 7.779a1.5 1.5 0 11-2.121 2.12l-7.779-7.777-7.778 7.778a1.5 1.5 0 11-2.121-2.121l7.778-7.779-7.778-7.778a1.5 1.5 0 012.121-2.121l7.778 7.778z",
    fill: "#FFF"
  })));
}

var _circle, _circle2, _circle3, _circle4, _circle5;
function _extends$2() {
  _extends$2 = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends$2.apply(this, arguments);
}
function SvgLoader(props) {
  return /*#__PURE__*/React.createElement("svg", _extends$2({
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      margin: "auto",
      background: "0 0"
    },
    width: 200,
    height: 200,
    viewBox: "0 0 100 100",
    preserveAspectRatio: "xMidYMid",
    display: "block"
  }, props), _circle || (_circle = /*#__PURE__*/React.createElement("circle", {
    cx: 84,
    cy: 50,
    r: 10,
    fill: "#3dabf5"
  }, /*#__PURE__*/React.createElement("animate", {
    attributeName: "r",
    repeatCount: "indefinite",
    dur: "0.9259259259259258s",
    calcMode: "spline",
    keyTimes: "0;1",
    values: "10;0",
    keySplines: "0 0.5 0.5 1",
    begin: "0s"
  }), /*#__PURE__*/React.createElement("animate", {
    attributeName: "fill",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "discrete",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "#3dabf5;#ffffff;#3dabf5;#ffffff;#3dabf5",
    begin: "0s"
  }))), _circle2 || (_circle2 = /*#__PURE__*/React.createElement("circle", {
    cx: 16,
    cy: 50,
    r: 10,
    fill: "#3dabf5"
  }, /*#__PURE__*/React.createElement("animate", {
    attributeName: "r",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "0;0;10;10;10",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "0s"
  }), /*#__PURE__*/React.createElement("animate", {
    attributeName: "cx",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "16;16;16;50;84",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "0s"
  }))), _circle3 || (_circle3 = /*#__PURE__*/React.createElement("circle", {
    cx: 50,
    cy: 50,
    r: 10,
    fill: "#fff"
  }, /*#__PURE__*/React.createElement("animate", {
    attributeName: "r",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "0;0;10;10;10",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "-0.9259259259259258s"
  }), /*#__PURE__*/React.createElement("animate", {
    attributeName: "cx",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "16;16;16;50;84",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "-0.9259259259259258s"
  }))), _circle4 || (_circle4 = /*#__PURE__*/React.createElement("circle", {
    cx: 84,
    cy: 50,
    r: 10,
    fill: "#3dabf5"
  }, /*#__PURE__*/React.createElement("animate", {
    attributeName: "r",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "0;0;10;10;10",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "-1.8518518518518516s"
  }), /*#__PURE__*/React.createElement("animate", {
    attributeName: "cx",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "16;16;16;50;84",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "-1.8518518518518516s"
  }))), _circle5 || (_circle5 = /*#__PURE__*/React.createElement("circle", {
    cx: 16,
    cy: 50,
    r: 10,
    fill: "#fff"
  }, /*#__PURE__*/React.createElement("animate", {
    attributeName: "r",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "0;0;10;10;10",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "-2.7777777777777777s"
  }), /*#__PURE__*/React.createElement("animate", {
    attributeName: "cx",
    repeatCount: "indefinite",
    dur: "3.7037037037037033s",
    calcMode: "spline",
    keyTimes: "0;0.25;0.5;0.75;1",
    values: "16;16;16;50;84",
    keySplines: "0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1",
    begin: "-2.7777777777777777s"
  }))));
}

var ID_PLACEHOLDER = ':id';
var MAX_PATH_LENGTH = 300;
var PRODUCTS = ['Health', 'Term'];
var isIdLike = function isIdLike(segment) {
  return /\d/.test(segment) || segment.length >= 20;
};
var scrubPath = function scrubPath(path) {
  var pathname = path.split(/[?#]/)[0];
  if (!pathname.startsWith('/')) return '/';
  return pathname.split('/').map(function (segment) {
    return segment && isIdLike(segment) ? ID_PLACEHOLDER : segment;
  }).join('/').slice(0, MAX_PATH_LENGTH);
};
var buildBookingUrl = function buildBookingUrl(options, page) {
  var _options$utm, _options$embed, _embed$embed_domain, _embed$embed_path, _embed$embed_type, _options$product, _options$prefill;
  var target = new URL(options.url, page.href);
  var params = target.searchParams;
  Object.entries((_options$utm = options.utm) != null ? _options$utm : {}).forEach(function (_ref) {
    var key = _ref[0],
      value = _ref[1];
    if (typeof value === 'string' && value) params.set(key, value);
  });
  var embed = (_options$embed = options.embed) != null ? _options$embed : {};
  params.set('embed_domain', (_embed$embed_domain = embed.embed_domain) != null ? _embed$embed_domain : page.host);
  params.set('embed_path', scrubPath((_embed$embed_path = embed.embed_path) != null ? _embed$embed_path : page.pathname));
  params.set('embed_type', (_embed$embed_type = embed.embed_type) != null ? _embed$embed_type : 'popup');
  var product = (_options$product = options.product) != null ? _options$product : (_options$prefill = options.prefill) === null || _options$prefill === void 0 ? void 0 : _options$prefill.product;
  if (product && PRODUCTS.includes(product)) params.set('product', product);
  return target;
};

var READY_TIMEOUT_MS = 10000;
var DEFAULT_TITLE = 'Book a call with Ditto';
var openHandler = null;
var closeHandler = null;
var rootStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 2147483000
};
var iframeStyle = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  border: 0,
  background: 'transparent',
  colorScheme: 'normal'
};
var overlayStyle = {
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 16,
  backgroundColor: 'rgba(31, 31, 31, 0.4)',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
};
var closeButtonStyle = {
  position: 'absolute',
  top: 16,
  right: 16,
  width: 44,
  height: 44,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'rgba(0, 0, 0, 0.35)',
  cursor: 'pointer'
};
var slowCardStyle = {
  maxWidth: 320,
  margin: '0 16px',
  padding: '16px 20px',
  borderRadius: 12,
  background: '#fff',
  color: '#1f1f1f',
  fontSize: 15,
  lineHeight: 1.4,
  textAlign: 'center'
};
var linkStyle = {
  display: 'inline-block',
  marginTop: 8,
  color: '#1765c1',
  fontWeight: 600
};
var TimelyWidget = function TimelyWidget() {
  var _widget$options$ifram;
  var _useState = React.useState(null),
    widget = _useState[0],
    setWidget = _useState[1];
  var _useState2 = React.useState('loading'),
    status = _useState2[0],
    setStatus = _useState2[1];
  var iframeRef = React.useRef(null);
  var closeButtonRef = React.useRef(null);
  var widgetRef = React.useRef(null);
  var openerRef = React.useRef(null);
  var close = React.useCallback(function () {
    var _current$options$onCl, _current$options;
    var current = widgetRef.current;
    if (!current) return;
    widgetRef.current = null;
    setWidget(null);
    var opener = openerRef.current;
    openerRef.current = null;
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    (_current$options$onCl = (_current$options = current.options).onClose) === null || _current$options$onCl === void 0 ? void 0 : _current$options$onCl.call(_current$options);
  }, []);
  var open = React.useCallback(function (options) {
    if (widgetRef.current) return;
    var url = buildBookingUrl(options, window.location);
    var next = {
      options: options,
      src: url.toString(),
      origin: url.origin
    };
    widgetRef.current = next;
    openerRef.current = document.activeElement;
    setStatus('loading');
    setWidget(next);
  }, []);
  React.useEffect(function () {
    openHandler = open;
    closeHandler = close;
    return function () {
      if (openHandler === open) openHandler = null;
      if (closeHandler === close) closeHandler = null;
    };
  }, [open, close]);
  React.useEffect(function () {
    if (!widget) return undefined;
    var _document = document,
      body = _document.body;
    var previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    var onMessage = function onMessage(event) {
      var _iframeRef$current;
      if (event.source !== ((_iframeRef$current = iframeRef.current) === null || _iframeRef$current === void 0 ? void 0 : _iframeRef$current.contentWindow)) return;
      if (event.origin !== widget.origin) return;
      var data = event.data;
      if (!data || typeof data !== 'object' || data.from !== 'timely') return;
      if (data.action === 'ready') setStatus('ready');else if (data.action === 'confirm-close') close();
    };
    window.addEventListener('message', onMessage);
    return function () {
      window.removeEventListener('message', onMessage);
      body.style.overflow = previousOverflow;
    };
  }, [widget, close]);
  React.useEffect(function () {
    var _closeButtonRef$curre;
    if (widget) (_closeButtonRef$curre = closeButtonRef.current) === null || _closeButtonRef$curre === void 0 ? void 0 : _closeButtonRef$curre.focus();
  }, [widget]);
  React.useEffect(function () {
    if (!widget || status === 'ready') return undefined;
    var onKeyDown = function onKeyDown(event) {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    var timer = status === 'loading' ? window.setTimeout(function () {
      return setStatus('slow');
    }, READY_TIMEOUT_MS) : undefined;
    return function () {
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [widget, status, close]);
  React.useEffect(function () {
    var _iframeRef$current2;
    if (widget && status === 'ready') (_iframeRef$current2 = iframeRef.current) === null || _iframeRef$current2 === void 0 ? void 0 : _iframeRef$current2.focus();
  }, [widget, status]);
  if (!widget) return null;
  var isReady = status === 'ready';
  var title = (_widget$options$ifram = widget.options.iframeTitle) != null ? _widget$options$ifram : DEFAULT_TITLE;
  return reactDom.createPortal(React__default.createElement("div", {
    style: rootStyle,
    "data-testid": 'timely-root'
  }, !isReady && React__default.createElement("div", {
    style: overlayStyle,
    role: 'dialog',
    "aria-modal": 'true',
    "aria-label": title
  }, React__default.createElement("button", {
    ref: closeButtonRef,
    type: 'button',
    "aria-label": 'Close',
    onClick: close,
    style: closeButtonStyle
  }, React__default.createElement(SvgCloseIcon, {
    width: 18,
    height: 18,
    "aria-hidden": 'true'
  })), React__default.createElement(SvgLoader, {
    width: 75,
    height: 57,
    role: 'img',
    "aria-label": 'Loading',
    style: {
      width: 75,
      height: 57
    }
  }), status === 'slow' && React__default.createElement("div", {
    style: slowCardStyle,
    role: 'alert'
  }, "This is taking longer than usual.", React__default.createElement("br", null), React__default.createElement("a", {
    href: widget.src,
    target: '_blank',
    rel: 'noopener',
    onClick: function onClick(event) {
      event.preventDefault();
      window.open(widget.src, '_blank', 'noopener');
      close();
    },
    style: linkStyle
  }, "Open in a new tab"))), React__default.createElement("iframe", {
    ref: iframeRef,
    id: 'timely-iframe',
    src: widget.src,
    title: title,
    style: _extends({}, iframeStyle, {
      opacity: isReady ? 1 : 0,
      pointerEvents: isReady ? 'auto' : 'none'
    }),
    tabIndex: isReady ? 0 : -1
  })), document.body);
};
var TimelyProvider = function TimelyProvider(_ref) {
  var children = _ref.children;
  return React__default.createElement(React.Fragment, null, children, React__default.createElement(TimelyWidget, null));
};
var openPopupWidget = function openPopupWidget(options) {
  if (typeof window === 'undefined') return;
  if (openHandler) {
    openHandler(options);
    return;
  }
  window.open(buildBookingUrl(options, window.location).toString(), '_blank', 'noopener');
};
var closePopupWidget = function closePopupWidget() {
  var _closeHandler;
  (_closeHandler = closeHandler) === null || _closeHandler === void 0 ? void 0 : _closeHandler();
};

exports.ID_PLACEHOLDER = ID_PLACEHOLDER;
exports.READY_TIMEOUT_MS = READY_TIMEOUT_MS;
exports.TimelyProvider = TimelyProvider;
exports.buildBookingUrl = buildBookingUrl;
exports.closePopupWidget = closePopupWidget;
exports.openPopupWidget = openPopupWidget;
exports.scrubPath = scrubPath;
//# sourceMappingURL=index.js.map
