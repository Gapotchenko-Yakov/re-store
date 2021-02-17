import React from 'react';
import ErrorIndicator from '../error-indicator';


class ErrorBoundry extends React.Component {

    state = {
        error: false
    };

    componentDidCatch(){
        setState({
            hasError: true
        });
    };


    render(){
        const {hasError} = this.state;
        
        const content = hasError? <ErrorIndicator /> : this.props.children;
        return content;

    }




}