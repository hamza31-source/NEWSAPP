import './App.css';
import React, { Component } from 'react';
import Navbar from './component/Navbar';
import News from './component/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default class App extends Component {
  pageSize =15;
  render() {
    return (
      <div>
        <Router>
          <Navbar />
           <Routes>
         <Route
    exact
    path="/"
    element={<News key="home" pageSize={this.pageSize} country="us" category="general" />}
  />
            <Route
              exact
            
              path="/general"
              element={<News key="general" pageSize={this.pageSize} country="us" category="general" />}
            />
            <Route
              exact
              path="/business"
              element={<News key="business" pageSize={this.pageSize} country="us" category="business" />}
            />
            <Route
              exact
              path="/entertainment"
              element={<News key="entertainment" pageSize={this.pageSize} country="us" category="entertainment" />}
            />
            <Route
              exact
              path="/esports"
              element={<News key="sports" pageSize={this.pageSize} country="us" category="sports" />}
            />
            <Route
              exact
              path="/technology"
              element={<News key="technology" pageSize={this.pageSize} country="us" category="technology" />}
            />
          </Routes>
        </Router>
      </div>
    );
  }
}
