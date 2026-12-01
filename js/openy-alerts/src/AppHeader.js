/*global location b:true*/
/*global drupalSettings b:true*/
/*eslint no-restricted-globals: ["warn", "drupalSettings"]*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import HeaderAlertItem from './components/HeaderAlertItem/HeaderAlertItem';
import Carousel from './components/Carousel/Carousel';
import cookie from 'react-cookies';

import { fetchAlerts } from './actions/backend';

class App extends Component {

  state = {activeSlide: 0, slideCount: 0};

  constructor(props) {
    super(props);
    this.next = this.next.bind(this);
    this.previous = this.previous.bind(this);
    this.goto = this.goto.bind(this);
    this.changeSlide = this.changeSlide.bind(this);
  }

  next() {
    this.slider.next();
  }

  previous() {
    this.slider.previous();
  }

  goto(num) {
    this.slider.goto(num);
  }

  changeSlide(activeSlide, slideCount) {
    this.setState({ activeSlide, slideCount });
  }

  componentWillMount() {
    this.state = { alerts_dismiss: cookie.load('alerts_dismiss') };
  }

  render() {
    let hil = null;
    const HeaderAlertItemList = () => {
      if (this.props.header) {
        var idx = 0;
        hil = Object.keys(this.props.header).map(i => {
          return this.props.header[i].map(a => {
            if (
              (typeof this.state.alerts_dismiss !== 'undefined' &&
                !this.state.alerts_dismiss.includes(parseInt(a.id))) ||
              typeof this.state.alerts_dismiss === 'undefined'
            ) {
              return (
                <HeaderAlertItem
                  key={parseInt(a.id)}
                  alertId={parseInt(a.id)}
                  label={a.title}
                  iconColor={a.iconColor}
                  alertStyle={a.alertStyle}
                  linkTitle={a.linkText}
                  linkUrl={a.linkUrl}
                  description={a.description}
                  txtColor={a.textColor}
                  bgColor={a.bgColor}
                  focus={this.goto}
                  index={idx++}
                />
              );
            } else {
              return null;
            }
          });
        });
        hil = hil.filter(Boolean);
        return hil;
      } else {
        return null;
      }
    };
    var prevArrowClasses = 'slick-prev slick-arrow',
      nextArrowClasses = 'slick-next slick-arrow';

    if (this.state.activeSlide === undefined || this.state.activeSlide === 0) {
      prevArrowClasses += ' hidden';
    }
    if (this.state.activeSlide >= this.state.slideCount - 1) {
      nextArrowClasses += ' hidden';
    }
    return (
      <div className="App">
        <div
          className={'header-alerts-list alerts header-alerts-list-processed'}
        >
          <Carousel ref={c => (this.slider = c)} onChange={this.changeSlide}>
            {HeaderAlertItemList()}
          </Carousel>
          <div className="container">
            <div className="slick__counter hidden">
              <span className="current" /> of <span className="total" />
            </div>
            {this.props.headerPager && (
              <div className="slick__arrow">
                <button
                  type="button"
                  className={prevArrowClasses}
                  aria-label="Previous alert message"
                  onClick={this.previous}
                >
                  Previous alert message
                </button>
                <button
                  type="button"
                  className={nextArrowClasses}
                  aria-label="Next alert message"
                  onClick={this.next}
                >
                  Next alert message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  componentDidMount() {
    let pathname = location.pathname.substring(1);
    let baseUrl = drupalSettings.path.baseUrl;
    if (baseUrl === '/') {
      this.props.fetchAlerts(`/${pathname}`);
      return;
    } else {
      let uri = `//${pathname}`.replace(new RegExp(baseUrl, 'g'), '');
      this.props.fetchAlerts(uri);
    }
  }
}

const mapDispatchToProps = dispatch => {
  return {
    fetchAlerts: uri => {
      dispatch(fetchAlerts(uri));
    }
  };
};

const mapStateToProps = state => {
  return {
    alerts: state.init.alerts,
    header: state.init.alerts.header,
    headerPager: state.init.headerPager
  };
};

const AppHeader = connect(
  mapStateToProps,
  mapDispatchToProps
)(App);

export default AppHeader;
