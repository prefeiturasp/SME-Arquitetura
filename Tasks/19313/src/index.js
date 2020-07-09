import React from 'react';
import ReactDOM from 'react-dom';

import './index.css';
import 'antd/dist/antd.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import TableRepositories from "./js/components/TableRepositories";
import { ThemeProvider } from 'styled-components';
import { useTheme } from '../../../../SME-ReactUI-Components/dist/index';
import Temas from './js/config/themes';

const tema = useTheme(Temas.temaSGP);

const wrapper = document.getElementById("container");
wrapper ? ReactDOM.render(
    <ThemeProvider theme={tema}>
        <TableRepositories />
    </ThemeProvider>
, wrapper) : false;
