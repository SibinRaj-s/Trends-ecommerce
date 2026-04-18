import React from 'react'
import '../DescriptionBox/Descriptionbox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">
                Description
            </div>
             <div className="descriptionbox-nav-box fade">
                Reviews (122)
            </div>
        </div>
        <div className="descriptionbox-description">
            <p>
                An e-commerce website is an online platform where businesses sell products or services directly to consumers over the internet, functioning as a digital 
                storefront with features like product listings, shopping carts, and secure payment gateways to facilitate transactions, much like a physical store but 
                accessible globally and 24/7. These sites allow users to browse, select items, and complete purchases electronically, enabling businesses to reach wider 
                audiences without a physical location
            </p>
            <p>
                Ecommerce is when individuals and companies buy or sell goods and services over the internet. Ecommerce can happen through a website, smartphone app,
                 social media platform, online marketplace, or other sales platform.
            </p>
        </div>
    </div>
  )
}

export default DescriptionBox