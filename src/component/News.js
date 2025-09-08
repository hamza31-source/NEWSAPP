import React, { Component } from "react";
import Newsitem from "./Newsitem";
import Loading from "./Loading";
import PropTypes from 'prop-types';

export class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 5,
    category: 'general',
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  capitalize = (word) => {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      page: 1,
      loading: false,
      totalResult: 0,
    };
    document.title = `${this.capitalize(this.props.category)} - Newshub`;
    this.handleScroll = this.handleScroll.bind(this);
  }

  componentDidMount() {
    this.updatenews();
    window.addEventListener("scroll", this.handleScroll);
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  }

 async updatenews() {
  try {
    this.setState({ loading: true });
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=47ed05c1ec484c86bd151a1dede80180&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    
    // Check if fetch failed (e.g. network error or invalid response)
    if (!data.ok) {
      throw new Error(`HTTP error! Status: ${data.status}`);
    }

    let passdata = await data.json();

    // Check if articles is an array
    if (!Array.isArray(passdata.articles)) {
      throw new Error("Invalid response: articles is not an array");
    }

    this.setState({
      articles: this.state.page === 1
        ? passdata.articles
        : [...this.state.articles, ...passdata.articles],
      totalResult: passdata.totalResults,
      loading: false,
    });

  } catch (error) {
    console.error("Failed to fetch news:", error);
    this.setState({ loading: false });
  }
}


 fetchMoreData = async () => {
  if (this.state.articles.length >= this.state.totalResult || this.state.loading) return;

  this.setState(
    prevState => ({ page: prevState.page + 1 }),
    () => this.updatenews()
  );
};
handleScroll() {
  if (
    window.innerHeight + document.documentElement.scrollTop + 1 >=
      document.documentElement.scrollHeight &&
    !this.state.loading
  ) {
    this.fetchMoreData();
  }
}

  render() {
    return (
      <div className="container my-3">
        <h2 className="text-center mb-4">
          Top {this.capitalize(this.props.category)} Headlines
        </h2>
        <div className="row">
          {this.state.articles.map((element) => (
            <div className="col-md-4 mb-4" key={element.url}>
              <Newsitem
                title={element.title ? element.title.substring(0, 40) + "..." : ""}
                description={
                  element.description ? element.description.substring(0, 60) + "..." : ""
                }
                urlToImage={element.urlToImage}
                url={element.url}
                author={element.author}
                date={element.publishedAt}
              />
            </div>
          ))}
        </div>
        {this.state.loading && <Loading />}
      </div>
    );
  }
}

export default News;
