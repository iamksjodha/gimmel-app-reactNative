// Mock file for react-dom to resolve dependency issues in React Native
module.exports = {
    // Mock any react-dom exports that might be used
    createPortal: () => null,
    findDOMNode: () => null,
    hydrate: () => null,
    render: () => null,
    unmountComponentAtNode: () => null,
    version: '18.0.0',
}; 