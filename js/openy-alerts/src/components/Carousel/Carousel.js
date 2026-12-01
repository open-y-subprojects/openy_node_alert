import React, { Component } from 'react';
import './carousel.css';

/**
 * One alert per page, scrolled by CSS scroll-snap.
 *
 * The parent calls next(), previous() and goto() and learns the visible slide
 * and the slide count from onChange(active, count). The classes slick-initialized,
 * slick-track, slick-slide, slick-active and slick-current are kept because the
 * themes and the QA suites read them; nothing of the slick library is loaded.
 */
class Carousel extends Component {
  constructor(props) {
    super(props);
    this.track = React.createRef();
    this.state = { active: 0 };
    this.count = 0;
    this.report = this.report.bind(this);
  }

  componentDidMount() {
    this.report();
  }

  componentDidUpdate() {
    this.report();
  }

  slides() {
    return Array.from(this.track.current ? this.track.current.children : []);
  }

  /**
   * Tells the parent about a changed active slide or slide count.
   */
  report() {
    const slides = this.slides();
    const width = this.track.current ? this.track.current.clientWidth : 0;
    const active = width ? Math.round(this.track.current.scrollLeft / width) : 0;
    if (active === this.state.active && slides.length === this.count) {
      return;
    }
    this.count = slides.length;
    this.setState({ active });
    if (this.props.onChange) {
      this.props.onChange(active, slides.length);
    }
  }

  goto(index, smooth = false) {
    const slide = this.slides()[index];
    if (!slide) {
      return;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.track.current.scrollTo({
      left: slide.offsetLeft,
      behavior: smooth && !reduceMotion ? 'smooth' : 'auto',
    });
  }

  next() {
    this.goto(Math.min(this.state.active + 1, this.count - 1), true);
  }

  previous() {
    this.goto(Math.max(this.state.active - 1, 0), true);
  }

  render() {
    const slides = React.Children.toArray(this.props.children);
    return (
      <div className="alerts-carousel slick-initialized">
        <div
          className="alerts-carousel__track slick-track"
          ref={this.track}
          onScroll={this.report}
        >
          {slides.map((slide, index) => {
            const current = index === this.state.active ? ' slick-active slick-current' : '';
            return (
              <div className={'alerts-carousel__slide slick-slide' + current} key={slide.key}>
                <div>{slide}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}

export default Carousel;
