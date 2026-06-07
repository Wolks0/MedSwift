// src/context/AddressContext.js

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
} from 'firebase/firestore';

import {
  auth,
  db,
} from '../firebase/config';

const AddressContext =
  createContext();

export const useAddresses = () =>
  useContext(AddressContext);

export const AddressProvider = ({
  children,
}) => {
  const [addresses, setAddresses] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses =
    async () => {
      try {
        const user =
          auth.currentUser;

        if (!user) {
          setLoading(false);
          return;
        }

        const q = query(
          collection(
            db,
            'addresses'
          ),
          where(
            'uid',
            '==',
            user.uid
          )
        );

        const snapshot =
          await getDocs(q);

        const list = [];

        snapshot.forEach(
          (docItem) => {
            list.push({
              id: docItem.id,
              ...docItem.data(),
            });
          }
        );

        setAddresses(list);

        setLoading(false);
      } catch (error) {
        console.log(error);

        setLoading(false);
      }
    };

  const saveAddress =
    async (address) => {
      try {
        const user =
          auth.currentUser;

        if (!user) return;

        const newAddress = {
          uid: user.uid,

          address,

          createdAt:
            new Date().toISOString(),
        };

        const docRef =
          await addDoc(
            collection(
              db,
              'addresses'
            ),
            newAddress
          );

        const updatedList = [
          {
            id: docRef.id,
            ...newAddress,
          },
          ...addresses,
        ];

        setAddresses(
          updatedList
        );
      } catch (error) {
        console.log(error);
      }
    };

  // UPDATE ADDRESS

  const editAddress =
    async (
      id,
      newAddress
    ) => {
      try {
        await updateDoc(
          doc(
            db,
            'addresses',
            id
          ),
          {
            address:
              newAddress,
          }
        );

        const updated =
          addresses.map(
            (item) => {
              if (
                item.id === id
              ) {
                return {
                  ...item,
                  address:
                    newAddress,
                };
              }

              return item;
            }
          );

        setAddresses(
          updated
        );
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        loading,
        saveAddress,
        editAddress,
        fetchAddresses,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};
