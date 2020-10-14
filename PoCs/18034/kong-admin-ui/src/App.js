import React from 'react';
import './App.css';
import { 
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Paper
} from '@material-ui/core';

import {
    BrowserRouter as Router,
    Switch,
    Route,
    Link
} from 'react-router-dom';

import DashboardIcon from '@material-ui/icons/Dashboard';
import SettingsIcon from '@material-ui/icons/Settings';
import SettingsInputComponentIcon from '@material-ui/icons/SettingsInputComponent';
import AccountTreeIcon from '@material-ui/icons/AccountTree';
import MapIcon from '@material-ui/icons/Map';

import DashboardView from './views/dashboard/DashboardView';
import AppHeader from './components/app-header/AppHeader';
import ServicesView from './views/services/ServicesView';
import NewServiceView from './views/services/NewServiceView';
import GraphView from './views/graph/GraphView';

export default class App extends React.Component {
    componentDidMount() {
        
    }

    render() {
        return (
            <div className="App">
                <Router>
                    <div style={{ display: "flex", flexDirection: "column", height: "100%"}}>
                        <AppHeader />
                        <div style={{ display: "flex", flexDirection: "row", flexGrow: "1", justifyContent: "stretch"}}>
                            <Paper style={{borderRight: "1px solid #ddd", minWidth: "250px"}}>
                                <List>
                                    <ListItem button component={Link} to='/' key={"key_dashboard"}>
                                        <ListItemIcon><DashboardIcon /></ListItemIcon>
                                        <ListItemText primary={"Dashboard"}/>
                                    </ListItem>

                                    <ListItem button component={Link} to='/services' key={"key_services"}>
                                        <ListItemIcon><AccountTreeIcon /></ListItemIcon>
                                        <ListItemText primary={"Services"}/>
                                    </ListItem>

                                    <ListItem button component={Link} to='/plugins' key={"key_plugins"}>
                                        <ListItemIcon><SettingsInputComponentIcon /></ListItemIcon>
                                        <ListItemText primary={"Plugins"}/>
                                    </ListItem>

                                    <ListItem button component={Link} to='/graph' key={"key_graph"}>
                                        <ListItemIcon><MapIcon /></ListItemIcon>
                                        <ListItemText primary={"Graph"}/>
                                    </ListItem>

                                    <ListItem button component={Link} to='/settings' key={"key_settings"}>
                                        <ListItemIcon><SettingsIcon /></ListItemIcon>
                                        <ListItemText primary={"Settings"}/>
                                    </ListItem>
                                </List>
                            </Paper>
                            <Switch>
                                <Route path="/services/new">
                                    <NewServiceView></NewServiceView>
                                </Route>

                                <Route path="/services">
                                    <ServicesView></ServicesView>
                                </Route>

                                <Route path="/plugins">
                                    Plugins
                                </Route>

                                <Route path="/graph">
                                    <GraphView></GraphView>
                                </Route>

                                <Route path="/settings">
                                    Settings
                                </Route>

                                <Route path="/">
                                    <DashboardView></DashboardView>
                                </Route>
                            </Switch>
                        </div>
                    </div>
                </Router>
            </div>
        );
    }
}
