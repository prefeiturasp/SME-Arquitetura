import React from 'react';

import {
    Typography,
    Divider,
    Grid,
    TextField, Paper, Button
} from '@material-ui/core';
import ServicesService from '../../services/ServicesService';

const inputContainerStyle = {
    display: "flex",
    justifyContent: "stretch"
};

const inputStyle = {
    flexGrow: "1"
};

export default class NewServiceView extends React.Component {
    state = {
        isLoading: false,
        formData: {
            name: '',
            retries: 5,
            connect_timeout: 60000,
            protocol: 'http',
            host: '',
            port: 80,
            path: '',
            write_timeout: 60000,
            read_timeout: 60000,
            tags: []
        }
    };

    handleFormDataChange = (event) => {
        let propertyName = event.target.name;
        let propertyValue = event.target.value;
        let newStateObject = this.state;
        newStateObject.formData[propertyName] = propertyValue;
        this.setState(newStateObject);
    };

    renderFormContent = () => (<Grid container spacing={2}>
        <Grid item xs={8} style={inputContainerStyle}>
            <TextField id="name" name="name" label="Name" size="small" defaultValue="" variant="outlined" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="retries" name="retries" label="Retries" size="small" defaultValue="5" variant="outlined" type="number" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="connect_timeout" name="connect_timeout" label="Conn. Timeout" size="small" defaultValue="60000" variant="outlined" type="number" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="protocol" name="protocol" label="Protocol" size="small" defaultValue="http" variant="outlined" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={6} style={inputContainerStyle}>
            <TextField id="host" name="host" label="Host" size="small" defaultValue="" variant="outlined" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="port" name="port" label="Port" size="small" defaultValue="80" variant="outlined" type="number" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="path" label="Path" name="path" size="small" defaultValue="" variant="outlined" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="write_timeout" name="write_timeout" label="Write Timeout" size="small" defaultValue="60000" variant="outlined" type="number" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>

        <Grid item xs={2} style={inputContainerStyle}>
            <TextField id="read_timeout" name="read_timeout" label="Read Timeout" size="small" defaultValue="60000" variant="outlined" type="number" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>
        
        <Grid item xs={4} style={inputContainerStyle}>
            <TextField id="tags" name="tags" label="Tags" size="small" defaultValue="" variant="outlined" style={inputStyle} onChange={this.handleFormDataChange} />
        </Grid>
    </Grid>);

    renderFormButtons = () => <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "flex-end"
    }}>
        <Button style={{marginRight: "10px"}} onClick={this.onButtonCancelClick}>Cancel</Button>
        <Button variant="contained" color="primary" onClick={this.onButtonSaveClick}>Save</Button>
    </div>;

    onButtonCancelClick = () => {
        window.history.back();
    };

    onButtonSaveClick = () => {
        this.setState({
            isLoading: true
        });

        ServicesService.post(this.state.formData).then((result) => {
            console.log(result);
            window.location.pathname = '/services';
        }).catch((error) => {
            console.error(error);
        });
    };

    render() {
        return (<div className="viewContent">
            <Typography variant="h5" color="textSecondary">New Service</Typography>
            <Divider></Divider>

            <Paper style={{padding: "20px", marginTop: "20px", marginBottom: "20px" }}>
                <this.renderFormContent></this.renderFormContent>
                <this.renderFormButtons></this.renderFormButtons>
            </Paper>
        </div>);
    }
}
