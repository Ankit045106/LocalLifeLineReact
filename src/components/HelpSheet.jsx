import { X } from 'lucide-react'
import React, { useState } from 'react'
import { addReport } from '../db/indexedDB'

const HelpSheet = ({ setHelpSheetModal, location }) => {

    const [userData, setUserdata] = useState({
        urgencyType: "",
        message: "",
        location,
        synced: false,
    })

    let handleChange = (e) => {
        const { name, value } = e.target;
        setUserdata((prev) => ({ ...prev, [name]: value }))
    }

    // TODO : HELO SHEET HANDLER FUNCTION
    let helpSheetHandler = (e) => {
        e.preventDefault()
        console.log(navigator);
        setHelpSheetModal(false);
        addReport(userData);
        setUserdata({
            urgencyType: "",
            message: "",
        })

    }

    return (
        <div className='custom-help-sheet w-[75dvw] md:w-[50dvw] lg:w-[25dvw] px-4 py-2'>
            <form className='flex flex-col justify-center items-center gap-2' onSubmit={helpSheetHandler}>

                <div className="custom-help-sheet-close-box w-full flex justify-end">
                    <button className='px-3 py-2' onClick={() => setHelpSheetModal(false)}><X /></button>
                </div>

                {/* // TODO : HELP CATEGORY */}
                <div className="custom-help-category-box">
                    <h4 htmlFor="">How urgent is it?</h4>
                    <div className="custom-urgency-type-options">
                        <label htmlFor="medical">
                            <input type="radio" name="urgencyType" id="medical" value="medical" onChange={handleChange} checked={userData.urgencyType === "medical"} />
                            <span>Medical</span>
                        </label>
                    </div>
                    <div className="custom-urgency-type-options">
                        <label htmlFor="food_water">
                            <input type="radio" name="urgencyType" id="food_water" value="food-water" onChange={handleChange} checked={userData.urgencyType === "food-water"} />
                            <span>Food/Water</span>
                        </label>
                    </div>
                    <div className="custom-urgency-type-options">
                        <label htmlFor="shelter">
                            <input type="radio" name="urgencyType" id="shelter" value="shelter" onChange={handleChange} checked={userData.urgencyType === "shelter"} />
                            <span>Shelter</span>
                        </label>
                    </div>
                    <div className="custom-urgency-type-options">
                        <label htmlFor="rescue">
                            <input type="radio" name="urgencyType" id="rescue"
                                value="rescue" onChange={handleChange} checked={userData.urgencyType === "rescue"} />
                            <span>Rescue</span>
                        </label>
                    </div>
                </div>

                {/* // TODO : MESSAGE */}
                <div className="custom-help-message-box w-full flex flex-col">
                    <label htmlFor="help-message" className='py-2'>Message</label>
                    <textarea name="message" id="help-message" className='border border-gray-300 rounded-sm p-2' placeholder='Type your message here...' value={userData.message} onChange={handleChange}></textarea>
                </div>

                <button className='bg-blue-400 text-white px-3 py-2 rounded-md font-semibold' type='submit'>SUBMIT</button>
            </form>
        </div>
    )
}

export default HelpSheet
