import React, { Component } from 'react';
import './App.css';
class App extends Component {
  constructor(){
    super();
    this.state={
      data:{
        name:"Velaga Akshaya",
        role:"Student",
        bio:"I am studying Btech CSE.KL University,vaddeswaram.",
        status:[{lablel:"posts",value:100},
          {lablel:"followers",value:2000},
          {lablel:"following",value:300}],
      }
    };
  }
  render() {
    const {data} =this.state;
    const baseurl= import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
          <img src={baseurl + "test-account.jpg"} alt="profile-pic" />
         <div className='info'>
          <legend className='name'>{data.name}</legend>
          <span className='role'>{data.role}</span>
          <legend className='bio'>{data.bio}</legend>
          <button className='follow'>Follow</button>
          <button className='message'>Message</button>
         </div>
          </div>
          <div className='status'>
          {data.status.map((d)=>(
            <div  className='info'>
              <legend className='value'>{d.value}</legend>
              <span className='label'>{d.lablel.toUpperCase()}</span>
            </div>
          ))}
            </div>
        </div>
    );
  }
}

export default App;
