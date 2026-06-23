import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

import '../../assets/css/Food.css';
import iconBack from '../../assets/img/menu/icon-back.svg';
import iconNavbar from '../../assets/img/menu/icon-navbar.svg';
import imgKakesobaNoodles from '../../assets/img/food/Kakesoba_Noodles.png';
import imgZarusobaNoodles from '../../assets/img/food/Zarusoba_Noodles.png';
import imgNishisobaNoodles from '../../assets/img/food/Nishisoba_Noodles.png';
import imgKamoseirosobaNoodles from '../../assets/img/food/Kamoseirosoba_Noodles.png';

const Soba = props => {
    let navigate = useNavigate();

    return(
        <div id="soba" className="content-wrapper">
            <Helmet>
                <title>Soba | YokaiDex Where you can find all information from Yokai-Watch games!</title>
                <meta property="og:image" content={imgKakesobaNoodles} />
                <meta property="og:url" content={imgKakesobaNoodles} />
            </Helmet>
            <div className="header-wrapper">
                <div className="container">
                    <div className="header-content" style={{ backgroundColor: "#8C6B4F", }}>
                        <div className="header-title-wrapper">
                            <span onClick={() => navigate(-1)} className="menu-back"><img alt="back" className="icon-back" src={iconBack} /></span>
                            <h1 className="header-title">Soba</h1>
                            <span onClick={props.toggleSidebar} className="menu-toggle"><img alt="navbar" className="icon-navbar" src={iconNavbar} /></span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="soba-content">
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
                                <td>Noodles in Broth</td>
                                <td><img alt="Noodles in Broth" className="img-food-content" src={imgKakesobaNoodles} /></td>
                                <td>Recovers a lot of HP</td>
                                <td>Yo-kai will like you some</td>
                            </tr>
                            <tr>
                                <td>Soba Noodles</td>
                                <td><img alt="Soba Noodles" className="img-food-content" src={imgZarusobaNoodles} /></td>
                                <td>Recovers a ton of HP</td>
                                <td>Yo-kai will like you some</td>
                            </tr>
                            <tr>
                                <td>Fishy Noodles</td>
                                <td><img alt="Fishy Noodles" className="img-food-content" src={imgNishisobaNoodles} /></td>
                                <td>Recovers a lot of HP</td>
                                <td>Yo-kai will like you a lot</td>
                            </tr>
                            <tr>
                                <td>Duck Noodles</td>
                                <td><img alt="Duck Noodles" className="img-food-content" src={imgKamoseirosobaNoodles} /></td>
                                <td>Recovers a ton of HP</td>
                                <td>Yo-kai will like you a ton</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Soba;