import React from 'react';
import Rete from 'rete';
import { ServiceNode } from './ServiceNode';


const _numSocket = new Rete.Socket("Route name");
export const NumSocket = _numSocket;


export default class NumControl extends Rete.Control {
    static component = ({ value, onChange }) => (
        <input
            type="text"
            value={value}
            ref={ref => {
                ref && ref.addEventListener("pointerdown", e => e.stopPropagation());
            }}
            onChange={e => onChange(e.target.value)}
        />
    );

    constructor(emitter, key, node, readonly = false) {
        super(key);
        this.emitter = emitter;
        this.key = key;
        this.component = NumControl.component;

        const initial = node.data[key] || 0;

        node.data[key] = initial;
        this.props = {
            readonly,
            value: initial,
            onChange: v => {
                this.setValue(v);
                this.emitter.trigger("process");
            }

        };
    }

    setValue(val) {
        this.props.value = val;
        this.putData(this.key, val);
        this.update();
    }
}


export class NumComponent extends Rete.Component {
    constructor() {
        super("Service");
        this.data.component = ServiceNode;
    }

    builder(node) {
        console.log(node);
        console.log(this);
        var out1 = new Rete.Output("num", node.data.service.name, NumSocket);
        var ctrl = new NumControl(this.editor, "num", node);
        return node.addControl(ctrl).addOutput(out1);
    }

    worker(node, inputs, outputs) {
        outputs["num"] = node.data.num;
    }
}


export class HostComponent extends Rete.Component {
    constructor() {
        super("Host");
    }

    builder(node) {
        var inp1 = new Rete.Input("num1", "Route 1", NumSocket);
        var inp2 = new Rete.Input("num2", "Route 2", NumSocket);

        inp1.addControl(new NumControl(this.editor, "num1", node));
        inp2.addControl(new NumControl(this.editor, "num2", node));

        return node
            .addInput(inp1)
            .addInput(inp2)
            .addControl(new NumControl(this.editor, "preview", node, true));
    }

    worker(node, inputs, outputs) {
        
    }
}

