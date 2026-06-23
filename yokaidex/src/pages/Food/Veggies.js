import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import '../../assets/css/Food.css';
import iconBack from '../../assets/img/menu/icon-back.svg';
import iconNavbar from '../../assets/img/menu/icon-navbar.svg';
import imgCarrot from '../../assets/img/food/Carrot-0.png';
import imgCucumber from '../../assets/img/food/Cucumber-0.png';
import imgBambooShoot from '../../assets/img/food/Bamboo_Shoot-0.png';
import imgSweetCorn from '../../assets/img/food/Sweet_Corn.png';
import imgAvocado from '../../assets/img/food/Avocado-0.png';
import imgGreenMango from '../../assets/img/food/Green_Mango-0.png';
import imgMatsutake from '../../assets/img/food/Matsutake-0.png';

const Veggies = props => {
    let navigate = useNavigate();

    return(
        <div id="veggies" className="content-wrapper">
            <Helmet>
                <title>Veggies | YokaiDex Where you can find all information from Yokai-Watch games!</title>
                <meta property="og:image" content={imgCarrot} />
                <meta property="og:url" content={imgCarrot} />
            </Helmet>
            <div className="header-wrapper">
                <div className="container">
                    <div className="header-content" style={{ backgroundColor: "#FF5111", }}>
                        <div className="header-title-wrapper">
                            <span onClick={() => navigate(-1)} className="menu-back"><img alt="back" className="icon-back" src={iconBack} /></span>
                            <h1 className="header-title">Veggies</h1>
                            <span onClick={props.toggleSidebar} className="menu-toggle"><img alt="navbar" className="icon-navbar" src={iconNavbar} /></span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="veggies-content">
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
                                <td>Carrot</td>
                                <td><img alt="Carrot" className="img-food-content" src={imgCarrot} /></td>
                                <td>Recovers a bit of HP</td>
                                <td>Yo-kai will like you a bit</td>
                            </tr>
                            <tr>
                                <td>Cucumber</td>
                                <td><img alt="Cucumber" className="img-food-content" src={imgCucumber} /></td>
                                <td>Recovers a bit of HP</td>
                                <td>Yo-kai will like you some</td>
                            </tr>
                            <tr>
                                <td>Bamboo Shoot</td>
                                <td><img alt="Bamboo Shoot" className="img-food-content" src={imgBambooShoot} /></td>
                                <td>Recovers a lot of HP</td>
                                <td>Yo-kai will like you a lot</td>
                            </tr>
                            <tr>
                                <td>Corn on the Cob</td>
                                <td><img alt="Corn on the Cob" className="img-food-content" src={imgSweetCorn} /></td>
                                <td>Recovers a chunk of HP</td>
                                <td>Yo-kai will like you a lot</td>
                            </tr>
                            <tr>
                                <td>Avocado</td>
                                <td><img alt="Avocado" className="img-food-content" src={imgAvocado} /></td>
                                <td>Recovers a bit of HP</td>
                                <td>Yo-kai will like you a lot</td>
                            </tr>
                            <tr>
                                <td>Green Mango</td>
                                <td><img alt="Green Mango" className="img-food-content" src={imgGreenMango} /></td>
                                <td>Recovers a ton of HP</td>
                                <td>Yo-kai will like you a lot</td>
                            </tr>
                            <tr>
                                <td>Matsutake</td>
                                <td><img alt="Matsutake" className="img-food-content" src={imgMatsutake} /></td>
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

export default Veggies;