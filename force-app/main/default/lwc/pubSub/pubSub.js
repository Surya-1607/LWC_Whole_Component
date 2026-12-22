// converting it to service component
//import { LightningElement } from 'lwc';
//export default class PubSub extends LightningElement {}
// In Service component we just write javascript(No html)
//In pubsub somebody is going to subscribe,
//sombody is going to publish
// and somebody is going to unsubscribe

import { api } from "lwc";

/**eslint-disable no-console */
 
const store = {};
 /** 
*subscribers a callback for an event
*@param {string} eventName Name of the event to listen for.
*@param {function} callback - Function to invoke when said event is fired.
*/
 
const subscribe = (eventName, callback) => { // arrow function(created a method to subscribe)
    if (!store[eventName]) {
        store[eventName] = new Set();
        }
        store[eventName].add(callback);
};
/** ex:-
  subscribe = ("ZeroToHero", function(message) ) => { // arrow function(created a method to subscribe)
    console.log(message)
};
 result:-
 store ={
    "ZeroToHero" :function(message){
        console.log(message)
    }
 }
 */
 
/** 
unsubscribe a callback for an event
@param (string) eventName Name of the event to unsubscribe from.
@param (function) callback Function to unsubscribe.
*/
const unsubscribe = (eventName, callback) => {
    if (store[eventName]) {
        store[eventName].delete(callback);
        }
};

/** 
*Publish an event to listener
*@param {string} eventName - Name of event to publish.
*@param {*} payload - Payload of the event to publish.
*/
const publish = (eventName, payload) => {
    if (store[eventName]) {
        store[eventName].forEach(callback => {
            try{
                callback(payload);
            } catch(error){
                console.error(error);
            }
        });
        }
};

export default {
    subscribe,
    unsubscribe,
    publish
};