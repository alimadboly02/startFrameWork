import React, { useState } from 'react';
import style from './profile.module.css'
import profile1 from '../../assets/poert1.png'
import profile2 from '../../assets/port2.png'
import profile3 from '../../assets/port3.png'

const Profile = () => {
    const imgs=[profile1,profile2,profile3,profile1,profile2,profile3]
    const layer = document.getElementById('layer')
    
    const [selectImage, setSelectImage] = useState(null)
    console.log(imgs)
    return (
       
        <>
            <div className='container py-5'>
                <div className="profile py-5">
                    <h1 className=' text-center  text-uppercase pt-5'>portfolio component</h1>
                    <div className=" d-flex justify-content-center align-items-center  ">
                        <div className={`line me-2`}></div>
                        <i className="fa-solid fa-star" />
                        <div className={`line ms-2`} />
                    </div>
                    <div className="row py-4 g-4">
                        {
                            imgs.map((img,index)=>{
                                return (
                                    <div key={index} className='col-lg-4'>
                            <div className="profile-img position-relative" onClick={()=>{
                                    setSelectImage(img)
                                    console.log('hello')

                                }}>
                                <img  src={img} alt={`img${index}`} className='img-fluid rounded-5'  />
                                <div className={`${style['cover-img']} position-absolute rounded-5  top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center `}>
                                    <i className="fa-solid fa-add fa-3x  "></i>
                                </div>
                            </div>

                        </div>
                        
                                )
                            })
                        }
                        
                    </div>
                </div>
            </div>
            {/* layer */}
           {selectImage && (
            <div   className={`${style['z-max']} position-fixed top-0 bottom-0 start-0 end-0 bg-info bg-opacity-25 py-5  d-flex justify-content-center align-items-center`} onClick={()=>setSelectImage(null)}>
                <div className="inner ">
                    <img src={selectImage} width={600} alt="" className='img-fluid rounded-5' onClick={(e)=>{
                        e.stopPropagation()
                    }} />
                </div>
            </div>
           )}

        </>


    );
}

export default Profile;
