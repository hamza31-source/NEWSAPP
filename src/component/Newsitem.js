import React, { Component } from 'react';

export class Newsitem extends Component {
  render() {
    let { title, description, urlToImage, url ,author,date} = this.props;
    return (
      <div className="card h-100 mb-4">
<img
  src={urlToImage || "https://dummyimage.com/400x200/cccccc/000000&text=No+Image"}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "https://dummyimage.com/400x200/cccccc/000000&text=No+Image";
  }}
  className="card-img-top"
  alt="News"
  style={{ height: "180px", objectFit: "cover" }}
/>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}...</h5>
          <p className="card-text">{description}...</p>
              <p className="card-text"><small className="text-body-secondary">by {!author?"unknown":author} on {new Date(date).toDateString()}</small></p>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-auto"
          >
            Read more
          </a>
        </div>
      </div>
    );
  }
}

export default Newsitem;
