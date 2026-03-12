import React, { useState } from 'react';
import { getMyPosition } from '../services/locationService';
import { addReport } from '../db/indexedDB';
import HelpSheet from './HelpSheet';

const ActionBar = () => {
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState({});
  const [helpSheetModal, setHelpSheetModal] = useState(false);

  // TODO : SAFE BUTTON HANDLER FUCNTION
  let handleSafeData = async () => {
    try {
      let loc = await getMyPosition();


    } catch (error) {
      console.log(error);
    }
  }

  // TODO : NEED HELP BUTTON HANDLER FUCNTION
  let handleHelpData = async () => {
    try {
      setLoading(true);
      const locRes = await getMyPosition();
      setLocation(locRes);
      setHelpSheetModal((prev) => !prev);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className='flex gap-[30px] relative'>
        {/* {loading && (<div>Loading...</div>)} */}
        <button className="btns safeBtn" onClick={handleSafeData}>SAFE</button>
        <button className="btns helpBtn" onClick={handleHelpData}>NEED HELP</button>
      </div>

      {helpSheetModal && (<HelpSheet setHelpSheetModal={setHelpSheetModal} location={location} />)}
    </>
  )
}

export default ActionBar
