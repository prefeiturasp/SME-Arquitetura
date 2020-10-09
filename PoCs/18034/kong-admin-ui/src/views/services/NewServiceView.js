import React from 'react';

import {
    Typography,
    Divider,
    Grid,
    TextField, Paper, Button
} from '@material-ui/core';

const inputContainerStyle = {
    display: "flex",
    justifyContent: "stretch"
};

const inputStyle = {
    flexGrow: "1"
};

export default class NewServiceView extends React.Component {
    state = {

    };

    constructor() {
        super();
    }

    render() {
        return <div class="viewContent">
            <Typography variant="h5" color="textSecondary">New Service</Typography>
            <Divider></Divider>

            <Paper style={{padding: "20px", marginTop: "20px", marginBottom: "20px" }}>
                <Grid container spacing={2}>
                    <Grid item xs={8} style={inputContainerStyle}>
                        <TextField id="edtName" label="Name" size="small" defaultValue="" variant="outlined" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtRetries" label="Retries" size="small" defaultValue="5" variant="outlined" type="number" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtConnectTimeout" label="Conn. Timeout" size="small" defaultValue="60000" variant="outlined" type="number" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtProtocol" label="Protocol" size="small" defaultValue="http" variant="outlined" style={inputStyle} />
                    </Grid>

                    <Grid item xs={6} style={inputContainerStyle}>
                        <TextField id="edtHost" label="Host" size="small" defaultValue="" variant="outlined" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtPort" label="Port" size="small" defaultValue="80" variant="outlined" type="number" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtPath" label="Path" size="small" defaultValue="" variant="outlined" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtWriteTimeout" label="Write Timeout" size="small" defaultValue="60000" variant="outlined" type="number" style={inputStyle} />
                    </Grid>

                    <Grid item xs={2} style={inputContainerStyle}>
                        <TextField id="edtReadTimeout" label="Read Timeout" size="small" defaultValue="60000" variant="outlined" type="number" style={inputStyle} />
                    </Grid>
                    
                    <Grid item xs={4} style={inputContainerStyle}>
                        <TextField id="edtTags" label="Tags" size="small" defaultValue="" variant="outlined" style={inputStyle} />
                    </Grid>
                </Grid>
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-end",
                    justifyContent: "flex-end"
                }}>
                    <Button style={{marginRight: "10px"}}>Cancel</Button>
                    <Button variant="contained" color="primary">Save</Button>
                </div>
            </Paper>
        </div>
    }
}
