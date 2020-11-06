import React from 'react';

import {
    Divider,
    Typography,
    Table,
    TableContainer,
    TableCell,
    TableBody,
    TableHead,
    TableRow,
    Paper,
    Fab,
    Grid, 
    TextField,
    Backdrop,
    CircularProgress,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Tabs,
    Tab
} from '@material-ui/core';

import { Link } from 'react-router-dom';
import ServicesService from '../../services/ServicesService';
import AddIcon from '@material-ui/icons/Add';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import Spacer from '../../components/Spacer';


const inputContainerStyle = {
    display: "flex",
    justifyContent: "stretch"
};

const inputStyle = {
    flexGrow: "1"
};


export default class ServicesView extends React.Component {
    state = {
        services: [],
        isLoading: false,
        expandedPanel: '',
        routes: [],
        selectedTabIndex: 0
    };

    componentDidMount() {
        this.setState({
            isLoading: true
        });

        ServicesService.get().then((result) => {
            this.setState({
                services: result.data.data,
                isLoading: false,
            });
        });
    }

    renderServicesTable = () => {
        return (<TableContainer component={Paper}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Url</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {this.state.services.map((row) => (
                        <TableRow key={row.id}>
                            <TableCell component="th" scope="row">
                                {row.id}
                            </TableCell>
                            <TableCell>{row.name}</TableCell>
                            <TableCell>{row.protocol + "://" + row.host + ":" + row.port + row.path}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>);
    };

    renderRoutesTable = () => {
        return (<TableContainer component={Paper}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>Id</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Paths</TableCell>
                        <TableCell>Methods</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {this.state.routes.map((route) => (
                        <TableRow key={route.id}>
                            <TableCell component="th" scope="row">
                                {route.id}
                            </TableCell>
                            <TableCell>{route.name}</TableCell>
                            <TableCell>{route.paths}</TableCell>
                            <TableCell>{route.methods}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>);
    };

    handleAccordionClick = (row) => {
        this.setState({ 
            expandedPanel: null,
            isLoading: true, 
            routes: [] 
        });

        ServicesService.getRoutes(row.name).then((result) => {
            this.setState({
                expandedPanel: row.id,
                isLoading: false,
                routes: result.data.data
            });
        });
    };

    renderServiceDetails = (row) => {
        return (
            <Grid container spacing={2} style={{marginTop: "10px"}}>
                <Grid item xs={8} style={inputContainerStyle}>
                    <TextField id={row.id + '_name'} name="name" label="Name" size="small" defaultValue={row.name} variant="outlined" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + '_retries'} name="retries" label="Retries" size="small" defaultValue={row.retries} variant="outlined" type="number" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + "_connect_timeout"} name="connect_timeout" label="Conn. Timeout" size="small" defaultValue={row.connect_timeout} variant="outlined" type="number" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + "_protocol"} name="protocol" label="Protocol" size="small" defaultValue={row.protocol} variant="outlined" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={6} style={inputContainerStyle}>
                    <TextField id={row.id + "_host"} name="host" label="Host" size="small" defaultValue={row.host} variant="outlined" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + "_port"} name="port" label="Port" size="small" defaultValue={row.port} variant="outlined" type="number" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + "_path"} label="Path" name="path" size="small" defaultValue={row.path} variant="outlined" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + "_write_timeout"} name="write_timeout" label="Write Timeout" size="small" defaultValue={row.write_timeout} variant="outlined" type="number" style={inputStyle} disabled />
                </Grid>

                <Grid item xs={2} style={inputContainerStyle}>
                    <TextField id={row.id + "_read_timeout"} name="read_timeout" label="Read Timeout" size="small" defaultValue={row.read_timeout} variant="outlined" type="number" style={inputStyle} disabled />
                </Grid>
                
                <Grid item xs={4} style={inputContainerStyle}>
                    <TextField id={row.id + "_tags"} name="tags" label="Tags" size="small" defaultValue={row.tags} variant="outlined" style={inputStyle} disabled />
                </Grid>
            </Grid>
        );
    };

    handleChange = (event, newValue) => {
        this.setState({
            selectedTabIndex: newValue
        });
    };

    render() {
        return(<div className="viewContent">
            <Typography variant="h5" color="textSecondary">Services</Typography>
            <Divider></Divider>

            <div style={{ marginTop: "20px" }}>
                {this.state.services.map((row) => (
                    <Accordion expanded={this.state.expandedPanel === row.id} key={row.id}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1bh-content"
                            id="panel1bh-header"
                            onClick={() => this.handleAccordionClick(row)}
                        >
                            <Typography>{row.name}</Typography>
                            <Spacer></Spacer>
                            <Typography color="textSecondary">{row.id}</Typography>
                        </AccordionSummary>
                        <AccordionDetails style={{flexDirection: "column", display: "flex"}}>
                            <div style={{ borderTop: '1px solid #ddd', borderBottom: '1px solid #ddd' }}>
                                <Tabs
                                    indicatorColor="primary"
                                    textColor="primary"
                                    onChange={this.handleChange}
                                    variant="fullWidth"
                                    position="static"
                                    value={this.state.selectedTabIndex}
                                >
                                    <Tab label="Details" value={0}></Tab>
                                    <Tab label="Routes" value={1}></Tab>
                                </Tabs>
                            </div>
                            <div>
                                {this.state.selectedTabIndex === 0 ? this.renderServiceDetails(row) : <div/>}
                                {this.state.selectedTabIndex === 1 ? <this.renderRoutesTable></this.renderRoutesTable> : <div/>}
                            </div>
                        </AccordionDetails>
                    </Accordion>
                ))}

                <Fab 
                    color="primary" 
                    component={Link} 
                    to="/services/new" 
                    aria-label="add" 
                    style={{ 
                        position: "absolute", 
                        bottom: "32px", 
                        right: "32px" 
                    }}
                >
                    <AddIcon />
                </Fab>
            </div>

            <Backdrop open={this.state.isLoading} style={{zIndex: 9999}}>
                <CircularProgress color="inherit" />
            </Backdrop>
        </div>);
    }
}
