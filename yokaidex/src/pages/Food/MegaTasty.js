import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

import '../../assets/css/Food.css';
import iconBack from '../../assets/img/menu/icon-back.svg';
import iconNavbar from '../../assets/img/menu/icon-navbar.svg';
import imgDeliciousticks from '../../assets/img/food/Deliciousticks.png';

const MegaTasty = props => {
    let navigate = useNavigate();

    return(
        <div id="mega-tasty" className="content-wrapper">
            <Helmet>
                <title>Mega Tasty | YokaiDex Where you can find all information from Yokai-Watch games!</title>
                <meta property="og:image" content={imgDeliciousticks} />
                <meta property="og:url" content={imgDeliciousticks} />
            </Helmet>
            <div className="header-wrapper">
                <div className="container">
                    <div className="header-content" style={{ backgroundColor: "#FF982D", }}>
                        <div className="header-title-wrapper">
                            <span onClick={() => navigate(-1)} className="menu-back"><img alt="back" className="icon-back" src={iconBack} /></span>
                            <h1 className="header-title">Mega Tasty</h1>
                            <span onClick={props.toggleSidebar} className="menu-toggle"><img alt="navbar" className="icon-navbar" src={iconNavbar} /></span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mega-tasty-content">
                <div className="container">
                    <table cellSpacing={0} className="table-food">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Image</th>
                                <th>On Friend</th>
                                <th>On Foe</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Mega Tasty Bar</td>
                                <td><img alt="Mega Tasty Bar" className="img-food-content" src={imgDeliciousticks} /></td>
                                <td>Recovers a bit of HP</td>
                                <td>Yo-kai will like you a lot</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default MegaTasty;