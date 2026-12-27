const dialogHandler = (input, dialogState, dialogFlags, statusbar, dialogArr) => {
    if (input.isKeyDown('KeyE') && Date.now() - dialogState.lastInput >= 500)
        {
            // momDialogEasterEggTrigger = false;
            dialogState.active = true;

            dialogState.i += 1;
            dialogState.lastInput = Date.now();

            if (dialogState.i == dialogArr.length) {
                dialogState.active = false;
                // momDialogEasterEggTrigger = false;

                dialogFlags.leaveHouseFlag = true;
            }
        }

        if (dialogState.active == true)
        {
            statusbar = dialogArr[dialogState.i];
        }
}