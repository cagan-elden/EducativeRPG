let millisToHours = (millis) => {

    let hours = Math.floor(millis / 3_600_000);
    let minutes = Math.floor(
        (Math.floor(millis / 1000) % 3600) / 60
    );

    return { hours, minutes }

}

export default millisToHours;