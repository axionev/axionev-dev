import React, {Component} from "react";

class OldCard extends Component {
    constructor(props){
        super(props)
        this.state = {liked:false}
    }

    toggleLike = () => {
        this.setState({liked: !this.state.liked})
    }

    render() {
        return(
            <div>
                <p>{this.state.liked ? "Liked" : "Not Liked"}</p>
                <button onClick={this.toggleLike}>Toggle</button>
            </div>
        )
    }
}

export default OldCard