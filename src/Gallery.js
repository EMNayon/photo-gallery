import React, { useState } from 'react'
import './gallery.css';
import {AiOutlineClose}from "react-icons/ai";
import img1 from './imgs/1.jpg';
import img2 from './imgs/2.jpg';
import img3 from './imgs/3.png';
import img4 from './imgs/4.png';
import img5 from './imgs/5.jpg';
import img6 from './imgs/6.jpg';
import img7 from './imgs/7.jpg';
import img8 from './imgs/8.jpg';
import img9 from './imgs/9.jpg';
import img10 from './imgs/10.jpg';
import img11 from './imgs/11.jpg';
import img12 from './imgs/12.jpg';
import img13 from './imgs/13.JPG';
import img14 from './imgs/14.jpg';
import img15 from './imgs/15.jpg';
import img16 from './imgs/16.jpeg';
import img17 from './imgs/17.jpeg';
import img18 from './imgs/18.jpeg';
import img19 from './imgs/19.jpeg';
import img20 from './imgs/20.jpeg';
export default function Gallery() {

    let data = [
        {
            id: 1,
            imgSrc : img1
        },
        {
            id: 2,
            imgSrc :  img2
        },
        {
            id: 3,
            imgSrc :  img3
        },
        {
            id: 4,
            imgSrc :  img4
        },
        {
            id: 5,
            imgSrc :  img5
        },
        {
            id: 6,
            imgSrc :  img6
        },
        {
            id: 7,
            imgSrc :  img7
        },
        {
            id: 8,
            imgSrc :  img8
        },
        {
            id: 9,
            imgSrc :  img9
        },
        {
            id: 10,
            imgSrc :  img10
        },
        {
            id: 11,
            imgSrc :  img11
        },
        {
            id: 12,
            imgSrc :  img12
        },
        {
            id: 13,
            imgSrc :  img13
        },
        {
            id: 14,
            imgSrc :  img14
        },
        {
            id: 15,
            imgSrc :  img15
        },
        {
            id: 16,
            imgSrc :  img16
        },
        {
            id: 17,
            imgSrc :  img17
        },
        {
            id: 18,
            imgSrc :  img18
        },
        {
            id: 19,
            imgSrc :  img19
        },
        {
            id: 20,
            imgSrc :  img20
        },
        {
            id: 7,
            imgSrc :  img7
        },
        {
            id: 7,
            imgSrc :  img7
        },
        {
            id: 7,
            imgSrc :  img7
        }
    ]
    const [model , setModel] = useState(false);
    const [tempImgSrc, setTempImgSrc] = useState('');
    const getImg = (imgSrc) => {
        // console.warn(imgSrc);
        setTempImgSrc(imgSrc);
        setModel(true);
    }
  return (
    <>
      <div className={model ? "model open" : "model"}>
            <img src={tempImgSrc} alt='pic'/>
            <AiOutlineClose onClick={()=> setModel(false)}/>
      </div>
       <div className='gallery'>
           { data.map((item,index) => {
                return (
                    <div className='pics' key={index} onClick={()=> getImg(item.imgSrc)}>
                        <img src={item.imgSrc} alt='gallery' style={{width:'100%'}}/>
                    </div>
                );
            })}
       </div>
    </>
  )
}
