// eslint-disable-next-line @typescript-eslint/no-explicit-any
const logger = (store: any) => (next: any) => (action:any) => {
    console.log('Dispatching action:', action.type);
    const result = next(action);
    console.log('Next state:', store.getState());
    return result;
}

export default logger;