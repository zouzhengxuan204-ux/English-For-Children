import {Component,type ReactNode} from 'react';
import {audioService} from '../lib/audio';

/** Keep a failed scene from taking down navigation or the saved checkpoint. */
export class StoryBoundary extends Component<{children:ReactNode;onExit:()=>void},{failed:boolean;attempt:number}> {
 state={failed:false,attempt:0};
 static getDerivedStateFromError(){return {failed:true};}
 componentDidCatch(){audioService.stop();}
 render(){return this.state.failed?<div className="pilot-error" role="alert"><h3>这个画面暂时没有打开</h3><p>学习记录还在，可以重新打开故事，或先返回。</p><button className="button primary" onClick={()=>this.setState(s=>({failed:false,attempt:s.attempt+1}))}>重新打开故事</button><button className="button soft" onClick={this.props.onExit}>返回故事世界</button></div>:<div key={this.state.attempt}>{this.props.children}</div>;}
}
