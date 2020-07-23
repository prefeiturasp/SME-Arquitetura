import React from 'react';
import ReactDOM from 'react-dom';

import '@fortawesome/fontawesome-free/css/all.min.css';
import { ThemeProvider, useTheme } from '@sme/secretui/dist';

import TableRepositories from "./js/components/TableRepositories";
import TableRepositories2 from "./js/components/TableRepositories2";

const { themeSGP } = useTheme();

const wrapper = document.getElementById("container");
wrapper ? ReactDOM.render(
    <ThemeProvider theme={themeSGP}>
        {/* <TableRepositories2 /> */}
        <TableRepositories />
    </ThemeProvider>
, wrapper) : false;
