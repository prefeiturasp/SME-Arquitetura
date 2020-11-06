import React from 'react';

import {
    AppBar,
    Toolbar,
    Typography,
    Button
} from '@material-ui/core';

export default class AppHeader extends React.Component {
    render() {
        return (
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6">
                        Kong Admin UI
                    </Typography>

                    <div style={{ display: 'flex', flexGrow: 1}}></div>
                    
                    <Button color="inherit">Login</Button>
                </Toolbar>
            </AppBar>
        );
    }
}
