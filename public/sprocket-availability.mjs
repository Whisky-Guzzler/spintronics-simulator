export function getDistinctAvailableSprocketLevels(part, isLevelAvailable)
{
    let availableLevels = [];
    let availableRadii = [];

    for (let level = 0; level < part.sprocketExists.length; level++)
    {
        if (!part.sprocketExists[level] || !isLevelAvailable(level))
            continue;

        let radius = part.sprocketRadius[level];
        if (availableRadii.includes(radius))
            continue;

        availableRadii.push(radius);
        availableLevels.push(level);
    }

    return availableLevels;
}
