import React from 'react';
import { CircularProgress, Backdrop } from '@material-ui/core';
import ReactRenderPlugin, { Control } from 'rete-react-render-plugin';
import ConnectionPlugin from "rete-connection-plugin";
import AreaPlugin from "rete-area-plugin";
import MinimapPlugin from "rete-minimap-plugin";
import Rete from 'rete';
import { NumComponent, HostComponent } from './NumControl';
import ServicesService from '../../services/ServicesService';


export default class GraphView extends React.Component {
    state = {
        services: [],
        isLoading: false,
        components: [
            new NumComponent(), 
            new HostComponent()
        ]
    };

    registerComponents(editor, engine) {
        this.state.components.map(c => {
            editor.register(c);
            engine.register(c);
            return c;
        });
    }

    async createEditor(container) {
        var editor = new Rete.NodeEditor("kong-admin-ui@0.1.0", container);
        editor.use(ConnectionPlugin);
        editor.use(ReactRenderPlugin);
        editor.use(MinimapPlugin);
    
        var engine = new Rete.Engine("kong-admin-ui@0.1.0");
        this.registerComponents(editor, engine);

        for(let index = 0; index < this.state.services.length; index++) {
            var serviceNode = await this.state.components[0].createNode({ 
                service: this.state.services[index]
            });
            serviceNode.position = [0, 150 * index];
            editor.addNode(serviceNode);
        }

        var add = await this.state.components[1].createNode();
        add.position = [500, 240];
        editor.addNode(add);
    
        // TODO editor.connect(n1.outputs.get("num"), add.inputs.get("num1"));
    
        editor.on(
            "process nodecreated noderemoved connectioncreated connectionremoved",
            async () => {
                await engine.abort();
                await engine.process(editor.toJSON());
            }
        );
    
        editor.view.resize();
        editor.trigger("process");
        AreaPlugin.zoomAt(editor, editor.nodes);
    }

    componentDidMount() {
        this.setState({
            isLoading: true
        });

        ServicesService.get().then((result) => {
            this.setState({
                services: result.data.data,
                isLoading: false
            });
        });
    }
  
    render() {
        return (
            !this.state.isLoading 
                ? <div className="viewContent" >
                    <div 
                        style={{overflow: "hidden"}}
                        ref={ref => ref && this.createEditor(ref, this.state.services)}
                    ></div>
                </div>
                : <Backdrop open={this.state.isLoading} style={{zIndex: 9999}}>
                    <CircularProgress color="inherit" />
                </Backdrop>
        );
    }
}
  

export class GraphViewControl extends Control {
    constructor(emitter, key, name) {
        super(key);
        this.render = 'react';
        this.component = GraphView;
        this.props = { emitter, name };
    }
}
