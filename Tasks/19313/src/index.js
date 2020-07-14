import React from 'react';
import ReactDOM from 'react-dom';

import './index.css';
import 'antd/dist/antd.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import TableRepositories from "./js/components/TableRepositories";
import { ThemeProvider, useTheme } from '../../../../SME-ReactUI-Components/dist/index';

const { themeSGP } = useTheme();

const wrapper = document.getElementById("container");
wrapper ? ReactDOM.render(
    <ThemeProvider theme={themeSGP}>
        <TableRepositories />
    </ThemeProvider>
, wrapper) : false;
